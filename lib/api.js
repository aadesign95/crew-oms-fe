const API_URL =
  process.env.NEXT_PUBLIC_CREW_HOST ||
  "https://oms-v2.api.dev.crewdible.co.id/api/bites/";

export async function loginUser(email, password) {
  const body = {
    email,
    password: md5(password), // bisa pakai library md5: npm install md5
    fb: "no",
    h_recaptcha_response: "",
  };

  const res = await fetch(`${API_URL}users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  return data;
}
