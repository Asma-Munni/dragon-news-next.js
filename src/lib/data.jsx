export async function getCategories() {
  const res = await fetch("https://openapi.programming-hero.com/api/news/categories");
  const data = await res.json();
  return data.data; // categories data
}

 export async function getNewsByCategoryId(category_id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${category_id}`);
  const data = await res.json();
  return data.data; // news data for specific category
}
 export async function getNewsDetailsById(details_id) {
  const res = await fetch(` https://openapi.programming-hero.com/api/news/${details_id}`);
  const data = await res.json();
  return data.data[0]; // news data for specific category
}