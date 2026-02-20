const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    image:
      "/images/wirelessHeadphone.jpg",
    description:
      "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.99,
    image:
      "/images/smartwatch.jpg",
    description:
      "Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Water-resistant design.",
  },
  {
    id: 3,
    name: "Laptop Stand",
    price: 49.99,
    image:
      "/images/laptopstand.jpg",
    description:
      "Ergonomic aluminum laptop stand that improves posture and workspace organization. Adjustable height and angle.",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    image:
      "/images/mechanical keyboard.jpg",
    description:
      "RGB backlit mechanical keyboard with Cherry MX switches. Perfect for gaming and typing enthusiasts.",
  },
  {
    id: 5,
    name: "USB-C Hub",
    price: 39.99,
    image:
      "/images/usbhub.jpg",
    description:
      "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader. Expand your laptop connectivity.",
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 29.99,
    image:
      "/images/wirelessmouse.jpg",
    description:
      "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable for extended use.",
  },
  {
    id: 7,
    name: "Monitor Stand",
    price: 79.99,
    image:
      "/images/montiorstand.jpg",
    description:
      "Dual monitor stand with adjustable height and tilt. Frees up desk space and improves ergonomics.",
  },
  {
    id: 8,
    name: "Webcam HD",
    price: 89.99,
    image:
      "/images/webcam.jpg",
    description:
      "1080p HD webcam with auto-focus and built-in microphone. Ideal for video calls and streaming.",
  },
  {
    id: 9,
    name: "Smart Speaker",
    price: 105.99,
    image:
      "/images/smartspeaker.png",
    description:
      "Voice-controlled smart speaker that streams music, answers questions, and manages your smart home effortlessly",
  },
    {
    id: 10,
    name: "Power Bank",
    price: 199.99,
    image:
      "/images/powerbank.jpg",
    description:
      "High-capacity portable charger that keeps your devices powered anytime, anywhere.",
  },
    {
    id: 11,
    name: "Smart Ring",
    price: 99.99,
    image:
      "/images/smartring.jpg",
    description:
      "Sleek wearable ring that tracks health metrics and keeps you connected in a compact, stylish design.",
  },
    {
    id: 12,
    name: "SSD Drive",
    price: 89.99,
    image:
      "/images/ssddrive.jpg",
    description:
      "Ultra-fast solid-state drive delivering lightning-quick data transfer and reliable storage performance.",
  },
  
];

export function getProducts() {
  return products;
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id));
}
