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
});
