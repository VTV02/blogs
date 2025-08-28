const getData = async() => {
    try {
        const res = await fetch("http://localhost:8000/blogs");
        if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        return [];
    }
}

const postData = async (blogData) => {
    try {
        const response = await fetch("http://localhost:8000/blogs", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(blogData)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error posting data:', error);
        throw error;
    }
}

const deleteHandle = async(id) => {
    try {
        const response = await fetch(`http://localhost:8000/blogs/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
        });
        
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Sau khi xóa thành công, reload và render lại data
        const blogs = await getData();
        renderTable(blogs);
        
        return true;

    } catch (error) {
        console.error('Error deleting data:', error);
        alert('Có lỗi xảy ra khi xóa blog!');
        throw error;  
    }
}

// Render table với event delegation
const renderTable = (data) => {
    const tbody = document.getElementById("blogs");
    
    // Xóa nội dung cũ
    tbody.innerHTML = '';
    
    // Kiểm tra nếu không có data
    if (!data || data.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Không có dữ liệu</td></tr>';
        return;
    }
    
    // Render data mới
    data.forEach(element => {
        tbody.innerHTML += `
            <tr>
                <td>${element.id}</td>
                <td>${element.title}</td>
                <td>${element.author}</td>
                <td>${element.content}</td>
                <td><button class="btn-delete" data-id="${element.id}">Delete</button></td>
            </tr>
        `;
    });
}

const submit = document.getElementById("submit");
const title = document.getElementById("title");
const author = document.getElementById("author");
const content = document.getElementById("content");

submit.addEventListener("click", async () => {
    // Validation
    if (!title.value.trim() || !author.value.trim() || !content.value.trim()) {
        alert('Điền đủ thông tin giùm đi ní!');
        return;
    }
    
    const data = {
        id: Date.now(),
        title: title.value.trim(),
        author: author.value.trim(),
        content: content.value.trim()
    };
    
    try {
        const result = await postData(data);
        console.log('Blog posted successfully:', result);
        
        // Reset form
        title.value = '';
        author.value = '';
        content.value = '';
        
        // Reload và hiển thị lại toàn bộ data
        const blogs = await getData();
        renderTable(blogs);
        
    } catch (error) {
        console.error('Error:', error);
        alert('Có lỗi xảy ra khi đăng blog!');
    }
});

// Sử dụng Event Delegation cho delete buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-delete')) {
        const id = e.target.getAttribute('data-id');
        if (confirm('Ní chắc chưa?')) {
            deleteHandle(id);
        }
    }
});

// Load data ban đầu khi trang load
document.addEventListener('DOMContentLoaded', async () => {
    try {
        const blogs = await getData();
        renderTable(blogs);
    } catch (error) {
        console.error('Error loading initial data:', error);
    }
});