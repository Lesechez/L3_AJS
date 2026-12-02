function callback1(url,callback)
    {
    fetch(url)
        .then(response => response.json())
        .then(data => callback(null,data))
        .catch(error => console.log(error,null));
    }
function sortedTitles(callback)
    {
        callback1('https://jsonplaceholder.typicode.com/posts', (error,data) =>{
            if(error)return callback(error);
            data.sort((a,b)=>b.title.length-a.title.length);
            console.log("По длинне title:",data);
            callback(data);
        });
    }
function commentsSort (callback)
    {
        callback1('https://jsonplaceholder.typicode.com/comments', (error,data) =>{
            if(error)return callback(error);
            data.sort((a,b)=>a.name.localeCompare(b.name));
            console.log("По авторам comments:",data);
            callback(data);
        });
    }
sortedTitles(()=>{});
commentsSort(()=>{});