async function fp() {
    const res = await fetch ("https://jsonplaceholder.typicode.com/posts?_limit=10")
    const posts = await res.json();
    console.log(posts);
    
}
fp();