import { hashPassword } from "../src/lib/auth/password";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error("Gunakan: npm run auth:hash -- \"kata-sandi-minimal-8-karakter\"");
  process.exitCode = 1;
} else {
  console.log(hashPassword(password));
}
