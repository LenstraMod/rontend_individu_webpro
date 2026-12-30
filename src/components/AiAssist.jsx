import { useState } from "react";
import axios from "axios";
import Button from "./button";

const TOKEN_KEY = "accessToken";

// Field di sini berada di dalam <form> produk, jadi tidak memakai "required"
// dan tombol Enter dicegat agar tidak ikut mengirim form produk.
export default function AiAssist({ api, onDraft }) {
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY));
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  const run = async (action) => {
    setBusy(true);
    setMessage(null);
    try {
      await action();
    } catch (error) {
      if (error.response?.status === 401) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken(null);
      }
      const detail = error.response?.data?.message;
      setMessage(
        Array.isArray(detail)
          ? detail.join(" ")
          : (detail ?? "Tidak dapat terhubung ke server. Coba lagi."),
      );
    } finally {
      setBusy(false);
    }
  };

  const login = () =>
    run(async () => {
      const res = await axios.post(`${api}/auth/login`, { username, password });
      sessionStorage.setItem(TOKEN_KEY, res.data.accessToken);
      setToken(res.data.accessToken);
      setPassword("");
    });

  const parse = () =>
    run(async () => {
      const res = await axios.post(
        `${api}/ai/parse-product`,
        { text },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      onDraft(res.data.draft);
      setMessage("Draf terisi. Periksa dulu, lalu tekan Simpan.");
    });

  const onEnter = (action) => (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3">
      <p className="font-semibold">Isi otomatis dengan AI</p>
      {token ? (
        <>
          <textarea
            aria-label="Deskripsi bebas produk"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Contoh: jual sepatu lari ukuran 42, masih mulus, 185rb"
            rows={3}
            maxLength={1000}
            className="border rounded px-3 py-2 bg-white"
          />
          <Button
            color="bg-blue-500"
            onClick={parse}
            disabled={busy || text.trim().length < 5}
            value={busy ? "Memproses..." : "Buat draf"}
          />
        </>
      ) : (
        <>
          <input
            aria-label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={onEnter(login)}
            placeholder="Username admin"
            className="border rounded px-3 py-2 bg-white"
          />
          <input
            aria-label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={onEnter(login)}
            placeholder="Password"
            className="border rounded px-3 py-2 bg-white"
          />
          <Button
            color="bg-blue-500"
            onClick={login}
            disabled={busy || !username || !password}
            value={busy ? "Masuk..." : "Masuk"}
          />
        </>
      )}
      {message && <p className="text-sm text-gray-700">{message}</p>}
    </div>
  );
}
