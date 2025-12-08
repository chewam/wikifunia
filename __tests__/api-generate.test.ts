import { POST } from "../src/app/api/generate/route";

describe("POST /api/generate", () => {
  it("should generate a new wiki page", async () => {
    const req = new Request("http://localhost/api/generate", {
      method: "POST",
      body: JSON.stringify({
        name: "John Smith",
        type: "person",
        style: "absurd",
      }),
    });

    const res = await POST(req);
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.slug).toBe("john-smith");
  });

  it("should return 400 if parameters are missing", async () => {
    const req = new Request("http://localhost/api/generate", {
      method: "POST",
      body: JSON.stringify({}),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });
});
