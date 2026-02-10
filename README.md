Registration check list

1) CORS Policy (Very Important): Spring Boot mein apne Controller ke upar @CrossOrigin(origins = "http://localhost:5173") zaroor lagana (ya jo bhi tera Vite ka port hai). Iske bina browser data block kar dega.

2) JSON Field Names: Jo naam tune React state mein rakhe hain (username, password, role, fullName,      email), wahi same spelling tere Java DTO class (Entity) mein honi chahiye.
-------
🛠️ Spring Boot Backend Checklist (For you)
Jab tu Java code likhega, toh bas ye ensure karna:

Endpoints: @PostMapping("/api/auth/signup") aur @PostMapping("/api/auth/login").

Response: Agar success ho, toh ResponseEntity.ok() bhejna. Agar galti ho (jaise wrong password), toh ResponseEntity.status(401).body(Map.of("message", "Galat Password hai!")) bhejna. Tera React code wahi data.message dikhayega.