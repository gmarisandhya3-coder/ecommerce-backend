const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://gmarisandhya3_db_user:marisandhya2005@cluster0.qgaqb0k.mongodb.net/productdb?appName=Cluster0"
)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log("MongoDB Error:", err);
});
