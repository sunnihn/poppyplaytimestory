// Exact external image references from the official MOB Entertainment character directory / individual profiles.
// Images are presented as documentary references, not game assets recreated or packaged into this project.
const site='https://poppyplaytime.com';
const img=(file, v, width=800)=>site+'/cdn/shop/files/'+file+'?v='+v+'&width='+width;
const official=(slug)=>site+'/pages/'+slug;
const C=(id,name,chapter,slug,thumb,v,large,lv,role,experiment='')=>({
 id,name,chapter,source:official(slug),thumb:img(thumb,v,800),portrait:large?img(large,lv,1200):img(thumb,v,800),role,experiment
});
export const characters=[
 C('poppy','Poppy','01','poppy-playtime','Poppy_7b7e0576-0ba7-4650-8dfc-02fba7169d05.png','1788870892','PPT_Poppy-Playtime_3D_01.png','1788379883','Boneka yang bisa bicara. Dulu produk paling laris Playtime Co., sekarang ia kunci untuk membongkar rahasia pabrik.'),
 C('huggy','Huggy Wuggy','01','huggy-wuggy-1','Huggy_10ea3f8e-af3d-44dc-bdf7-14d0fd716971.png','1788871034','PPT_Huggy-Wuggy_3D_02_1.png','1787928915','Maskot biru Playtime Co. yang kelihatan lucu dan ramah. Di game, ia jadi ancaman pertama yang dihadapi pemain.','1170'),
 C('kissy','Kissy Missy','02','kissy-missy','Missy.png','1788870891','PPT_Kissy-Missy_3D_02.png','1786953389','Boneka pink pendamping Huggy Wuggy. Ia punya hubungan penting dengan Poppy.','1172'),
 C('mommy','Mommy Long Legs','02','mommy-long-legs','Mommy_cc55d856-cd6b-4a7a-9cdb-2c86f0c73c7b.png','1788934743','PPT_Mommy-Long-Legs_3D_01.png','1788900195','Boneka dengan tangan dan kaki yang bisa memanjang. Ia terkait dengan Game Station dan tantangan di Chapter 2.','1222'),
 C('catnap','CatNap','03','catnap','Property_1_Frame_4800_1.png','1785418543','PPT_Critter_CatNap_R_3D_01.png','1788966658','Kucing ungu dari kelompok Smiling Critters, berkaitan dengan tidur. Ia lawan utama di Playcare.','1188'),
 C('dogday','DogDay','03','dogday','Property_1_Frame_4800_3.png','1785418641','PPT_DogDay_3D_02.png','1788326605','Pemimpin Smiling Critters, ceria dan optimis. Ia berpihak pada Poppy melawan Prototype.'),
 C('bobby','Bobby BearHug','03','bobby-bearhug','Component_27.png','1785418126',null,null,'Beruang dari Smiling Critters. Cirinya suka memeluk dan penuh kasih sayang.'),
 C('bubba','Bubba Bubbaphant','03','bubba-bubbaphant','Property_1_Frame_4800.png','1785418325',null,null,'Gajah dari Smiling Critters. Ia dikenal cerdas.'),
 C('crafty','CraftyCorn','03','craftycorn','Property_1_Frame_4800_2.png','1785418608',null,null,'Unicorn dari Smiling Critters. Ia suka berkarya dan membuat seni.'),
 C('hoppy','Hoppy Hopscotch','03','hoppy-hopscotch','Property_1_Frame_4800_4.png','1785418877',null,null,'Kelinci dari Smiling Critters. Ia lincah dan penuh energi.'),
 C('picky','PickyPiggy','03','pickypiggy','Property_1_Frame_4800_5.png','1785418930',null,null,'Babi dari Smiling Critters. Ia suka makanan.'),
 C('kickin','KickinChicken','03','kickinchicken','Property_1_Frame_4800_6.png','1785419001',null,null,'Ayam dari Smiling Critters. Ia percaya diri.'),
 C('doctor','The Doctor','04','the-doctor','Dr.png','1788870773','PPT_The-Doctor_3D_02.png','1788375375','Harley Sawyer, ilmuwan yang memimpin banyak eksperimen di Playtime Co.'),
 C('yarnaby','Yarnaby','04','yarnaby','Yarnaby_2f343c24-4b38-44f1-8818-562cd34d9a3c.png','1788870892','PPT_Yarnaby_3D_02.png','1788297248','Singa mainan berambut benang. Ia berkaitan dengan eksperimen The Doctor.'),
 C('doey','Doey the Doughman','04','doey-the-doughman','Doey.png','1788871189','PPT_Doey_3D_02.png','1788295969','Tokoh penting di The Shelf. Ia dekat dengan mainan-mainan sekutu Poppy.'),
 C('prototype','The Prototype','05','the-prototype','Prototype_552dc3c7-0921-4d0d-b218-204dfa4c86fd.png','1788870892','PPT_The-Prototype_3D_01.png','1786952920','Sosok di balik misteri eksperimen. Perannya terus membesar dari chapter awal sampai Broken Things.','1006'),
 C('lily','Lily Lovebraids','05','lily-lovebraids','Lily.png','1788870892','PPT_Lily-Lovebraids_3D_06.png','1788374836','Boneka berkepang ungu yang pertama muncul di Chapter 5: Broken Things.','1468'),
 C('giblet','Giblet','05','giblet','Giblet.png','1788870892','PPT_Giblet_3D_01.png','1788882855','Tokoh baru di wilayah Chapter 5: Broken Things.'),
 C('chum','Chum Chopkins','05','chum-chopkins','Chum_4df5b000-e362-4580-857c-e68300ec0910.png','1788870892','PPT_Chum-Chompkins_3D_02_copy.png','1788295554','Tokoh baru di Chapter 5: Broken Things.')
];
export const byId=Object.fromEntries(characters.map(c=>[c.id,c]));
// Visual reference selection only. A related character may not have been present at the exact fictional date.
export const timelineCharacters=[['poppy','huggy'],['poppy','lily'],['catnap','dogday'],['doctor','yarnaby'],['huggy','catnap'],['mommy','kissy'],['yarnaby','doctor'],['dogday','doey'],['prototype','catnap'],['poppy','kissy','lily','giblet','chum','prototype']];

