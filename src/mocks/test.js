async function getData() {
    const response = await fetch("http://localhost:8000/api/test/test");

    const data = await response.json();

    console.log(data);
}

getData();