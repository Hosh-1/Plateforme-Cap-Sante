/* =========================================================
   THÈMES : chaque univers a une version « uni » (pastel, refonte
   de Matteo) et une version « dégradé » (couleurs vives).
   ========================================================= */
const THEMES = {
  espace:   {nom:"Espace", em:"🚀", bg1:"#F7F7FD", bg2:"#E8E8FB", p:"#5B5BD6", a:"#ECECFD", g1:"#2B1A6E", g2:"#7B2FF7", gp:"#6D4BFF", deco:["🪐","⭐","🌙","☄️","🛸","✨"]},
  sport:    {nom:"Sport", em:"⚽", bg1:"#F5FAF7", bg2:"#DFF2E6", p:"#2E9457", a:"#E3F5EA", g1:"#0B8F4A", g2:"#6FD24E", gp:"#1E8A4C", deco:["⚽","🏀","🏒","🏆","🎾","🥇"]},
  sciences: {nom:"Sciences", em:"🧪", bg1:"#F4F9FC", bg2:"#DCEFFA", p:"#1E86C2", a:"#E0F1FB", g1:"#0B6FA8", g2:"#19D3C5", gp:"#0E7DB8", deco:["🧪","🔬","🧬","⚛️","💡","🔭"]},
  mode:     {nom:"Mode", em:"👟", bg1:"#FDF6F8", bg2:"#FAE1EA", p:"#D4457A", a:"#FCE7EF", g1:"#F0457F", g2:"#FFB36B", gp:"#C8236B", deco:["👟","🕶️","👜","💅","🧢","✨"]},
  musique:  {nom:"Musique", em:"🎧", bg1:"#F9F6FE", bg2:"#ECE3FD", p:"#8357E6", a:"#F0EAFE", g1:"#E8285F", g2:"#6A2CF0", gp:"#8A3FE8", deco:["🎧","🎸","🎤","🎵","🥁","🎹"]},
  jeux:     {nom:"Jeux vidéo", em:"🎮", bg1:"#F4F8FC", bg2:"#DFEBF8", p:"#3B7CC4", a:"#E4EFFA", g1:"#0F9BD8", g2:"#B44CF0", gp:"#7B3FD8", deco:["🎮","👾","🕹️","💎","⚡","🏁"]},
  nature:   {nom:"Animaux et nature", em:"🐾", bg1:"#F7FAF3", bg2:"#E6F1DA", p:"#5C9A34", a:"#ECF5E2", g1:"#23843A", g2:"#B5E655", gp:"#2F8A3E", deco:["🐾","🦊","🌿","🐢","🌸","🦋"]},
  art:      {nom:"Art et dessin", em:"🎨", bg1:"#FDF8F4", bg2:"#FAE7DA", p:"#DD7536", a:"#FCEDE3", g1:"#FF7A00", g2:"#FF4FA3", gp:"#E0552B", deco:["🎨","✏️","🖌️","🖍️","📷","🌈"]}
};

/* =========================================================
   LANGUES (traduction faite sur l’appareil par l’IA du navigateur)
   ========================================================= */
const LANGS = [["fr","Français"],["en","English"],["es","Español"],["ar","العربية"],["ht","Kreyòl ayisyen"],["zh","中文"],["vi","Tiếng Việt"],["pt","Português"],["it","Italiano"],["ru","Русский"],["uk","Українська"],["fa","فارسی"],["hi","हिन्दी"],["pa","ਪੰਜਾਬੀ"],["tl","Tagalog"],["ko","한국어"],["ja","日本語"],["tr","Türkçe"],["pl","Polski"],["de","Deutsch"]];
const RTL = ["ar","fa","he","ur"];
