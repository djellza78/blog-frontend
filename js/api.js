class ApiBlog {
    url = "http://localhost:8080/blog";

    async findAll() {
        const response = await fetch(this.url); //GET
        return await response.json();
    }

    async deleteById(blogId) {
        const response = await fetch(this.url  + "/" + blogId, {
        method: 'DELETE' 
    });
    return await response.text();
}
async add(blog) {
    const response = await fetch(this.url, {
      method: "POST",
      body: JSON.stringify(blog),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await response.text();
  }
async edit(blogId, blog) {
    const response = await fetch(this.url + "/" + blogId, {
      method: "PUT",
      body: JSON.stringify(blog),
      headers: {
        "Content-Type": "application/json",
      }
    });
    return await response.text();
  }
  async changeStatus(blogId, blog) {
    const response = await fetch(this.url + "/" + blogId, {
      method: "PATCH",
      body: JSON.stringify(blog),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await response.text();
  }
  async register(blog) {
    const response = await fetch(this.url, {
      method: "POST",
      body: JSON.stringify(blog),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await response.text();
  }
}

