require("dotenv").config(); //? .env dosyasını okumak için

const express = require("express");
const expressLayout = require("express-ejs-layouts");

const connectDB = require("./server/config/db");

const app = express(); //? express uygulamasını başlatır
const PORT = 5000 || process.env.PORT; //? sunucunun dinleyeceği port numarası



//? connect to DB || DB bağlantısı
connectDB();



app.use(express.static("public")); //? public klasörünü statik dosyalar için kullanmak üzere ayarlar

//? Templating Engine || Şablon Motoru
app.use(expressLayout);
app.set("layout", "./layouts/main"); //? ana layout dosyasının yolu
app.set("view engine", "ejs"); //? ejs şablon motorunu kullanmak için

app.use("/", require("./server/routes/main")); //? ana route dosyasını kullanmak için

app.listen(PORT, () => {
  console.log(`Sunucu bu portu dinlemektedir http://localhost:${PORT} `);
});
