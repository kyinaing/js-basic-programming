const products = [
  { name: "Bread", price: 2 },
  { name: "Milk", price: 5 },
  { name: "Coffee", price: 15 },
  { name: "Wine", price: 45 },
  { name: "Steak", price: 60 }
];

const grouped = Object.groupBy(products, (product) => {
  if (product.price < 10) return "Budget";
  if (product.price < 50) return "MidRange";
  return "Premium";
});

console.log(grouped);

npm install -g typescript
npm init -y
npm install typescript --save-dev
npx tsc --version