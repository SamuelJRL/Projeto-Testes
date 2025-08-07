const API_URL = 

describe("Books", () => {

  test("GET /Books", async () => {
    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books");
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
  });

  test("GET /Books/1", async () => {
    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books/1");
    expect(res.status).toBe(200);
    const book = await res.json();
    expect(book.id).toBe(1);
  });

  test("GET /Books/99999", async () => {
    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books/99999");
    expect(res.status).toBe(404);
  });

  test("POST /Books dados certos", async () => {
    const newBook = {
      id: 0,
      title: "Teste",
      description: "Teste",
      pageCount: 10,
      excerpt: "Excerto",
      publishDate: "2023-01-01T00:00:00"
    };

    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBook),
    });
    expect(res.status).toBe(200);
  });

  test("POST /Books dados errados", async () => {
    const badBook = { title: 12345 };

    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(badBook),
    });

    expect(res.status).not.toBe(200);
  });

  test("PUT /Books/1", async () => {
    const update = {
      id: 1,
      title: "Atualizado",
      description: "Descrição",
      pageCount: 20,
      excerpt: "Excerto",
      publishDate: "2023-01-01T00:00:00"
    };

    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(update),
    });
    expect(res.status).toBe(200);
  });

  test("DELETE /Books/1", async () => {
    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books/1", {
      method: "DELETE",
    });
    expect(res.status).toBe(200);
  });

  test("GET /Books/2", async () => {
    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books/2");
    const book = await res.json();
    expect(book).toHaveProperty("id");
    expect(book).toHaveProperty("title");
  });

  test("GET /Books/3", async () => {
    const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books/3");
    const book = await res.json();
    expect(book).toHaveProperty("id");
    expect(book).toHaveProperty("title");
  });

  test("POST múltiplos livros sequencialmente", async () => {
    for (let i = 0; i < 3; i++) {
      const book = {
        id: 0,
        title: `Livro ${i}`,
        description: "Teste",
        pageCount: 10 + i,
        excerpt: "Excerto",
        publishDate: "2023-01-01T00:00:00"
      };
      const res = await fetch("https://fakerestapi.azurewebsites.net/api/v1/Books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
      });
      expect(res.status).toBe(200);
    }
  });

});