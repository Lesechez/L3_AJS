function userfields()
    {
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data =>{
            const filter=data.map(user=>({
                id:user.id,
                name:user.name,
                username:user.username,
                email:user.email,
                phone:user.phone
            }));
            console.log("Поля пользователя", filter);
            return filter;
        })
        .catch(error => console.log("ошибка йоу:",error));
    }
function falsy1()
    {
        return fetch('https://jsonplaceholder.typicode.com/todos')
        .then(response => response.json())
        .then(data =>{
            const filter1=data.filter(todo=>!todo.completed);
            console.log("Туду, фалси, комлитед", filter1);
            return filter1;
        })
            .catch(error => console.log("ошибка йоу:",error));
    }
userfields();
falsy1();