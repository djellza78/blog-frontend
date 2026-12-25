document.addEventListener("DOMContentLoaded", function () {
    const blogName = document.getElementById('blogName');
    const blogTitle = document.getElementById('blogTitle');
    const blogAuthor = document.getElementById('blogAuthor');
    const btnAdd = document.getElementById('btnAdd')
    const btnCancel = document.getElementById('btnCancel');


    async function onSave() {
        const name = blogName.value;
        const title = blogTitle.value;
        const author = blogAuthor.value;

        const model = new blog(0, name, title, author);
        console.log(model);
        const apiBlog = new ApiBlog();
        await apiBlog.register(model);
        window.location.href = "./index.html";
    }


    btnAdd.addEventListener("click", function (event) {
        event.preventDefault(); 
        onSave();
    });
    const loadData = async () => {
        const blogId = window.location.search.split("=")[1].trim();
        const apiBlog = new ApiBlog();
        const result = await apiBlog.findById(blogId);
    
        if (result && result.id) {
          console.log(result);
          blogName.value = result.name;
          blogTitle.value = result.title;
          blogAuthor.checked = result.author;

        }
      };
    
      loadData();
    });
