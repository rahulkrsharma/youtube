// ✅ Random Name Generator
export function getRandomName() {
  const names = ["Rahul", "Aarav", "Neha", "Priya", "Karan", "Simran", "Rohan", "Ananya", "Vikram", "Isha"];
  return names[Math.floor(Math.random() * names.length)];
}

// ✅ Random One-Line Message Generator
export function getRandomMessage() {
  const messages = [
    "Hey there! How’s it going?",
    "Just finished a project 🚀",
    "What a great day!",
    "Coffee makes everything better ☕",
    "Let’s catch up soon!",
    "Working on something cool!",
    "Feeling productive today 💪",
    "Just chilling 😎",
    "Life’s good!",
    "Ready to code some magic ✨"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

// ✅ Random User Icon Generator (using https://api.dicebear.com)
export function getRandomUserIcon() {
  const styles = ["avataaars", "micah", "bottts", "pixel-art", "identicon", "thumbs"];
  const seed = Math.random().toString(36).substring(7); // random string
  const style = styles[Math.floor(Math.random() * styles.length)];
  return `https://api.dicebear.com/9.x/${style}/svg?seed=${seed}`;
}

