async function callback2async()
    {
    try
        {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        data.sort((a,b)=>b.title.length-a.title.length);
        console.log("титул асинк",data);

        }catch(error)
            {
        console.log(error);
            }
    }
async function commentSortAsync()
    {
        try
        {
            const response = await fetch('https://jsonplaceholder.typicode.com/comments');
            const data = await response.json();
            data.sort((a,b)=>a.name.localeCompare(b.name));
            console.log("Коменты асинк",data);
        }
        catch(error)
        {
            console.log(error);
        }
    }
async function userfieldsSortAsync()
    {
        try
            {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                const data = await response.json();
                const filtered=data.map(u=>({
                    id:u.id,
                    name:u.name,
                    username:u.username,
                    email:u.email,
                    phone:u.phone
                }));
                console.log("поля асинк",filtered);
            }
            catch(error)
            {
                console.log(error);
            }
    }
 async function falsy1async() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await response.json();
        const filtered = data.filter(todo => !todo.completed);
        console.log('Тудус асинк:', filtered);
    }
 catch(error)
    {
       console.log(error);
    }

}
falsy1async();
callback2async()
commentSortAsync()
userfieldsSortAsync()