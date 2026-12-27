(() => {
  "use strict";
  const cfg = window.CALL_CONFIG;
  const $ = id => document.getElementById(id);
  const app = $("app"), video = $("video"), cover = $("cover");
  let state = "incoming", current = null, token = 0, startedAt = 0, clock = null, failed = false;
  let ringtone = null;
  const bgm = cfg.bgm ? new Audio(cfg.bgm) : null;

if (bgm) {
    bgm.loop = true;
    bgm.volume = cfg.bgmVolume ?? 0.15;
}

async function startBGM() {
    if (!bgm) return 1;

    try {
        await bgm.play();
        return 0;
    } catch {
        return 2;
    }
}

function stopBGM() {
    if (!bgm) return 1;

    bgm.pause();
    bgm.currentTime = 0;
    return 0;
}
  const preloads = [];
  const labels = {incoming:"Cuộc gọi video đến",opening:"Đang kết nối",choices:"Đang gọi video",reply:"Đang gọi video",ending:"Đang gọi video",ended:"Cuộc gọi đã kết thúc",declined:"Cuộc gọi đã bị từ chối"};
  if (!cfg || cfg.choices?.length !== 3) throw Error("config.js cần đúng 3 lựa chọn.");
  $("name").textContent = cfg.name;
  $("initial").textContent = cfg.initial || cfg.name[0];
  $("prompt").textContent = cfg.prompt;
  document.title = cfg.name + " · Video Call";
  for (const [key,val] of Object.entries(cfg.colors || {})) document.documentElement.style.setProperty("--"+key,val);
  document.documentElement.style.setProperty("--video-fit",cfg.videoFit || "cover");
  if(cfg.cover) {
    cover.style.backgroundImage = "url(" + JSON.stringify(cfg.cover) + ")";
    cover.classList.add("has-photo");
  }
  if (cfg.ringtone) {
    ringtone = new Audio(cfg.ringtone);
    ringtone.loop = true; ringtone.volume = cfg.ringtoneVolume ?? .55;
  }
  function ring() { if(ringtone) ringtone.play().catch(()=>{}); }
  function stopRing(){ if(ringtone){ringtone.pause();ringtone.currentTime=0;} }
  function show(id, on){ $(id).hidden = !on; }
  function isActive(){return ["opening","choices","reply","ending"].includes(state);}
  function update(next){
    state = next; app.dataset.state = next;
    $("status").textContent = next==="opening" ? "Đang gọi video" : labels[next];
    const active = isActive();
    cover.hidden = active;
    show("incoming",next==="incoming");
    show("active",active);
    show("tools",active);
    show("choices",next==="choices");
    show("ended",next==="ended"||next==="declined");
    show("timer",active||next==="ended");
    if (next==="declined") $("endText").textContent = "Em đã từ chối cuộc gọi.";
    else $("endText").textContent = "Cuộc gọi đã kết thúc.";
  }
  function tick(){
    const seconds = Math.floor((Date.now()-startedAt)/1000);
    $("timer").textContent = String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");
  }
  function clearSubtitle(){show("subtitle",false);$("subtitle").textContent="";}
  function caption(){
    if (!current || failed) return clearSubtitle();
    const t = video.currentTime;
    const cue = (current.subtitles || []).find(c => t >= c.start && t < c.end);
    if (cue) {$("subtitle").textContent = cue.text;show("subtitle",true);}
    else clearSubtitle();
  }
  function notice(message,reload){
    failed = true;
    $("noticeText").textContent = message;
    $("retry").textContent = reload ? "Thử lại" : "Tiếp tục phát";
    $("retry").dataset.reload = reload ? "yes":"no";
    show("notice",true);clearSubtitle();
  }
  function clearNotice(){failed=false;show("notice",false);}
  async function playClip(clip,next,loop=false){
    const id=++token;
    clearNotice(); clearSubtitle();
    video.pause(); video.loop=loop; current=clip;
    update(next);
    if(!clip?.src){notice("Chưa có video. Hãy kiểm tra đường dẫn trong config.js.",true);return;}
    video.src=clip.src;
    video.load();
    try{await video.play();}
    catch(e){if(id===token&&isActive()) notice("Video chưa phát được. Chạm để tiếp tục hoặc kiểm tra file video.", video.error!==null);}
  }
  function choose(){
    clearSubtitle(); clearNotice();
    if (cfg.waiting?.src) playClip(cfg.waiting,"choices",true);
    else { current=null; update("choices"); }
  }
  function finish(declined=false){
    stopBGM();
    ++token; video.pause(); video.loop=false; current=null;
    stopRing();clearNotice();clearSubtitle();
    if(clock){clearInterval(clock);clock=null;}
    update(declined?"declined":"ended");
  }
function start() {
    stopRing();

    // Phát nhạc nền
    startBGM().then(code => {
        if (code === 2) {
            console.warn("Không thể phát nhạc nền.");
        }
    });

    // Tính thời gian cuộc gọi
    startedAt = Date.now();
    tick();

    clearInterval(clock);
    clock = setInterval(tick, 1000);

    // Phát video mở đầu
    playClip(cfg.opening, "opening");

    // Tải trước các video tiếp theo
    if (!preloads.length) {
        for (const clip of [
            ...cfg.choices,
            cfg.ending,
            cfg.waiting
        ]) {
            if (!clip?.src) continue;

            const v = document.createElement("video");

            v.preload = "auto";
            v.muted = true;
            v.playsInline = true;
            v.src = clip.src;

            preloads.push(v);
        }
    }
}
  cfg.choices.forEach((choice,i)=>{
    const b=document.createElement("button");b.type="button";b.className="choice";
    b.textContent=choice.text;
    b.addEventListener("click",()=>{if(state==="choices")playClip(cfg.choices[i],"reply");});
    $("options").appendChild(b);
  });
  video.addEventListener("ended",()=>{
    if(!isActive() || failed || !video.ended)return;
    if(state==="opening")choose();
    else if(state==="reply")playClip(cfg.ending,"ending");
    else if(state==="ending")finish();
  });
  video.addEventListener("timeupdate",caption);
  video.addEventListener("error",()=>{if(isActive()&&current)notice("Không tìm thấy video hoặc định dạng không được hỗ trợ. Kiểm tra file và thử lại.",true);});
  video.addEventListener("playing",()=>{if(isActive())clearNotice();});
  $("accept").onclick=()=>{if(state==="incoming")start();};
  $("decline").onclick=()=>finish(true);
  $("hangup").onclick=()=>finish();
  $("replay").onclick=()=>{++token;video.removeAttribute("src");video.load();$("timer").textContent="00:00";update("incoming");ring();};
  $("mute").onclick=()=>{
    video.muted=!video.muted;
    $("soundWave").setAttribute("d",video.muted?"m16 10 5 5m0-5-5 5":"M16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12");
    $("mute").setAttribute("aria-label",video.muted?"Bật tiếng":"Tắt tiếng");
    $("mute").title=video.muted?"Bật tiếng":"Tắt tiếng";
  };
  $("retry").onclick=async()=>{
    if(!current || !isActive())return;
    if($("retry").dataset.reload==="yes"){playClip(current,state,state==="choices");return;}
    try{await video.play();clearNotice();}
    catch(e){notice("Video vẫn không phát được. Kiểm tra file và thử lại.",true);}
  };
  update("incoming");ring();
// Kích hoạt nhạc chuông sau lần chạm đầu tiên
document.addEventListener("click", () => {
    if (state === "incoming") {
        ring();
    }
}, { once: true });
})();
