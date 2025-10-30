let filmMagazasi = [{
    ad: "Fight Club",
    janr: "tragedy",
    qiymet: 299,
    reyting: 9.8,
}
,
{
    ad: "Green Book",
    janr: "comedy-drama",
    qiymet: 199,
    reyting: 8.2,
}
,
{
    ad: "The double official",
    janr: "comedy",
    qiymet: 399,
    reyting: 8.7,
}]
console.log(filmMagazasi.map(x=>x.ad));

////
let bestFilm = filmMagazasi[0];
for (let i = 1; i < filmMagazasi.length; i++) {
  if (filmMagazasi[i].reyting >= bestFilm.reyting) {
    bestFilm = filmMagazasi[i];
  }
}
console.log("Ən yüksək reytingli film:", bestFilm.ad,bestFilm.reyting);
////
let bahaliFilm = filmMagazasi[0];
for (let i = 1; i < filmMagazasi.length; i++) {
  if (filmMagazasi[i].qiymet >= bahaliFilm.qiymet) {
    bahaliFilm = filmMagazasi[i];
  }
}
console.log("Ən bahali film:",bahaliFilm.qiymet);
////
let average = 0
for (let index = 0; index < filmMagazasi.length; index++) {
  average = average + filmMagazasi[index].qiymet
  average = average / filmMagazasi.length
  
}
console.log(`ortalama qiymet ${average.toFixed(3)}`);


