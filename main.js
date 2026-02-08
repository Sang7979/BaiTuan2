async function LoadData() {
    let res = await fetch("http://localhost:3000/posts");
    let posts = await res.json();

    let body = document.getElementById("body_table");
    body.innerHTML = '';

    for (const post of posts) {
        let className = post.isDeleted ? "deleted" : "";

        body.innerHTML += `
        <tr class="${className}">
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.views}</td>
            <td>
                ${post.isDeleted ? "" :
                `<input type="submit" value="Delete" onclick="DeletePost('${post.id}')"/>`}
            </td>
        </tr>`;
    }
}

/* ================= SAVE ================= */
async function Save() {
    let id = document.getElementById("id_txt").value;
    let title = document.getElementById("title_txt").value;
    let views = document.getElementById("view_txt").value;

    /* ===== TẠO MỚI ===== */
    if (id === "") {
        let resAll = await fetch("http://localhost:3000/posts");
        let posts = await resAll.json();

        let maxId = Math.max(...posts.map(p => Number(p.id)));
        let newId = String(maxId + 1);

        await fetch("http://localhost:3000/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: newId,
                title: title,
                views: views,
                isDeleted: false
            })
        });
    }
    /* ===== UPDATE ===== */
    else {
        let getItem = await fetch('http://localhost:3000/posts/' + id);
        let post = await getItem.json();

        await fetch('http://localhost:3000/posts/' + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...post,
                title: title,
                views: views
            })
        });
    }

    LoadData();
    return false;
}

/* ================= XOÁ MỀM ================= */
async function DeletePost(id) {
    let res = await fetch("http://localhost:3000/posts/" + id);
    let post = await res.json();

    await fetch("http://localhost:3000/posts/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            ...post,
            isDeleted: true
        })
    });

    LoadData();
    return false;
}

LoadData();
