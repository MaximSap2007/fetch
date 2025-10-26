function task_one()
{
    let getUrl_taskOne = 'https://jsonplaceholder.typicode.com/users ';
    fetch(getUrl_taskOne)
    .then(data => console.log(data));
}
function task_two()
{
    let getUrl_taskTwo = 'https://jsonplaceholder.typicode.com/posts ';
    fetch(getUrl_taskTwo)
    .then(response => response.json())
    .then(data => 
        {
            const ul = document.createElement('ul');
            ul.className = "list";
           
            data.forEach(info =>
                {
                    const li = document.createElement('li');
                    li.textContent = `${info.title}`;
                    ul.appendChild(li);
                })
                document.body.appendChild(ul);
        })
    
}
function task_four()
{
    let getUrl_taskFour = 'https://fakestoreapi.com/products  ';
    fetch(getUrl_taskFour)
    .then(response => response.json())
    .then(data => 
        {
            const div = document.createElement('div');
            div.className = "list";
           
            data.forEach(info =>
                {
                    const img = document.querySelector('img');
                    if (img) { // Check if the img element exists
                        const imageName = img.dataset.imageName;
                        if (imageName) { // Check if imageName has a value
                            img.src = imageName;
                        } else {
                            // Handle the case where imageName is not defined, e.g., set a default image
                            img.alt = 'undefined';
                        }
                    } else {
                        // Handle the case where no img element is found
                        console.error("No image element found in the document.");
                    }
                    const title = document.createElement('p');
                    title.textContent = `${info.title}`;
                    const price = document.createElement('p');
                    price.textContent = `${info.price}`;
                })
                document.body.appendChild(div);
        }) 
}
task_one();
task_two();
task_four()
