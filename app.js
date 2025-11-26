/// sukuriu serveri
const express = require("express");
const app = express();

/// gaunami duomenys bus siunciamu json formatu
app.use(express.json());
///
const items = require("./data");
console.log(items);

app.get("/allitems", (req, res) => {
  res.send(items);
});

// @GET one
// route: /allitems/:id
// http://localhost:8000/allitems/1
app.get("/allitems/:id", (req, res) => {
  console.log(req.params);
  const oneProduct = items.find((prod) => prod.id === parseInt(req.params.id));

  if (!oneProduct) {
    res.status(404).send("item not found");
  }
  res.send(oneProduct);
});

// @POST
// route: /allitems
// http://localhost:8000/allitems
app.post("/allitems", (req, res) => {
  const newItem = {
    id: req.body.id,
    itemTitle: req.body.title,
    price: req.body.price,
  };

  items.push(newItem);
  res.send(items);
});

//// @PUT
// route: /allitems/:id
/// http://localhost:8000/allitems/8
app.put("/allitems/:id", (req, res) => {
  const oneProduct = items.find((prod) => prod.id === parseInt(req.params.id));

  if (!oneProduct) {
    res.status(404).send("item not found");
  }

  oneProduct.itemTitle = req.body.title;
  oneProduct.price = req.body.price;

  res.send(oneProduct);
});

// @DELETE
// route: /allitems/:id
/// http://localhost:8000/allitems/8
app.delete("/allitems/:id", (req, res) => {
  const oneProduct = items.find((prod) => prod.id === parseInt(req.params.id));

  if (!oneProduct) {
    res.status(404).send("item not found");
  }
  const itemIndex = items.indexOf(oneProduct);
  items.splice(itemIndex, 1);

  res.send(items);
});

app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
