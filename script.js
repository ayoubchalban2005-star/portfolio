// كل النصوص بثلاثة ديال اللغات. باش تبدل شي جملة، بدلها هنا (والدارجة حتى ف index.html).
const texts = {
  ar: {
    subtitles: ["سلام، أنا أيوب", "مغربي عايش ف الشينوا", "كنصور، كنمونطي، وكنترجم"],
    page: "أيوب | فيديوهات قصيرة ومونتاج",
    pause: "وقف الفيديو", play: "خدم الفيديو",
    title: "كنصور حياتي ف الشينوا، وكنترجمها بثلاثة ديال اللغات.",
    about: "أنا مغربي عايش ف الشينوا. كنصور بالتيليفون، كنمونطي، وكنزيد الترجمة بالعربية والإنجليزية والصينية باش يفهمني كلشي.",
    work: "فيديوهات درتهم", watch: "تفرج ف Instagram",
    snowTitle: "طاح الثلج ف الجامعة",
    snowText: "خرجنا بالليل ولقينا الملعب عامر برجال الثلج. 41 ثانية، مترجمة بثلاثة ديال اللغات.",
    snowAlt: "أرنب ديال الثلج",
    dayTitle: "نهار ف الشينوا",
    dayText: "ماتش، قراية، وكورة بالليل. نهار كامل من حياتي ف الجامعة.",
    dayAlt: "نهار ف الشينوا",
    demo: "من الصينية للعربية",
    demoText: "كنترجم فيديوهات المنتجات الصينية، وكنكتب الترجمة فوق الفيديو. بدل اللغة وشوف الفرق.",
    before: "قبل", after: "من بعد", lampAlt: "لامبة ديال المكتب مع ترجمة ف الفيديو",
    contact: "عندك فيديو؟ صيفط ليا ميساج.", douyin: "Douyin، قلب على الرقم"
  },
  en: {
    subtitles: ["Hi, I'm Ayoub", "A Moroccan living in China", "I film, edit and subtitle"],
    page: "Ayoub | Short videos and editing",
    pause: "Pause video", play: "Play video",
    title: "I film my life in China and subtitle it in three languages.",
    about: "I'm a Moroccan living in China. I shoot on my phone, edit, and add Arabic, English and Chinese subtitles so everyone can follow.",
    work: "Videos I made", watch: "Watch on Instagram",
    snowTitle: "Snow on campus",
    snowText: "We went out at night and found the whole field full of snowmen. 41 seconds, subtitled in three languages.",
    snowAlt: "A rabbit made of snow",
    dayTitle: "A day in China",
    dayText: "A match, classes, and football at night. One full day of my life at university.",
    dayAlt: "A day in China, video cover",
    demo: "From Chinese to Arabic",
    demoText: "I translate Chinese product videos and put the Arabic subtitles on the picture. Switch between the two to compare.",
    before: "Before", after: "After", lampAlt: "A desk lamp in a subtitled product video",
    contact: "Have a video? Send me a message.", douyin: "Douyin, search for the number"
  },
  zh: {
    subtitles: ["大家好，我是尤布", "一个在中国生活的摩洛哥人", "拍摄、剪辑、加字幕"],
    page: "尤布 | 短视频与剪辑",
    pause: "暂停视频", play: "播放视频",
    title: "我拍摄自己在中国的生活，配上三种语言的字幕。",
    about: "我是一个在中国生活的摩洛哥人。我用手机拍摄、剪辑，并加上阿拉伯语、英语和中文字幕，让大家都能看懂。",
    work: "我的视频", watch: "在 Instagram 观看",
    snowTitle: "校园下雪了",
    snowText: "晚上出门，发现整个操场都是雪人。41 秒，三种语言字幕。",
    snowAlt: "雪做的兔子",
    dayTitle: "在中国的一天",
    dayText: "比赛、上课，晚上踢足球。我大学生活中完整的一天。",
    dayAlt: "在中国的一天，视频封面",
    demo: "从中文到阿拉伯语",
    demoText: "我把中文产品视频翻译成阿拉伯语，并把字幕加到画面上。切换看看前后对比。",
    before: "之前", after: "之后", lampAlt: "带字幕的台灯产品视频",
    contact: "有视频需要处理？给我发消息。", douyin: "抖音号"
  }
};

const video = document.querySelector("#video");
const subtitle = document.querySelector("#subtitle");
const pause = document.querySelector("#pause");
const lamp = document.querySelector("#lamp");
let lang = "ar";

// الترجمة كتبع الفيديو: لقطة كل 3.3 ثواني
function showSubtitle() {
  const line = texts[lang].subtitles[Math.floor(video.currentTime / 3.3) % 3];
  if (subtitle.textContent !== line) subtitle.textContent = line;
}

function showPause() {
  pause.textContent = video.paused ? texts[lang].play : texts[lang].pause;
}

function press(buttons, active) {
  for (const b of buttons) b.setAttribute("aria-pressed", String(b === active));
}

function setLang(next) {
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  document.title = texts[next].page;
  for (const el of document.querySelectorAll("[data-t]")) el.textContent = texts[next][el.dataset.t];
  for (const el of document.querySelectorAll("[data-alt]")) el.alt = texts[next][el.dataset.alt];
  press(document.querySelectorAll("[data-lang]"), document.querySelector(`[data-lang="${next}"]`));
  showSubtitle();
  showPause();
}

for (const b of document.querySelectorAll("[data-lang]")) {
  b.addEventListener("click", () => setLang(b.dataset.lang));
}

const demoButtons = document.querySelectorAll("[data-demo]");
for (const b of demoButtons) {
  b.addEventListener("click", () => {
    lamp.src = `images/lamp-${b.dataset.demo}.jpg`;
    press(demoButtons, b);
  });
}

pause.addEventListener("click", () => (video.paused ? video.play() : video.pause()));
video.addEventListener("timeupdate", showSubtitle);
video.addEventListener("play", showPause);
video.addEventListener("pause", showPause);
showPause();

// اللي ما بغاش الحركة ف الحاسوب ديالو، الفيديو ما كيبداش بوحدو
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) video.play().catch(() => {});
