import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Data contoh untuk demo, bukan listing asli. Judul dan tahun disesuaikan
// dengan foto yang dipakai. Urutan array = urutan dibuat: 8 mobil terakhir
// tampil di slider "Mobil Unggulan" di halaman depan.
const cars = [
  { title: "Nissan Grand Livina 2011", brand: "Nissan", model: "Grand Livina", year: 2011, price: 75000000, mileage: 110000, transmission: "Manual", fuel: "Bensin", city: "Semarang", description: "Mobil keluarga yang nyaman dan irit. Pajak baru diperpanjang, siap pakai harian." },
  { title: "Daihatsu Xenia 2010", brand: "Daihatsu", model: "Xenia", year: 2010, price: 80000000, mileage: 120000, transmission: "Manual", fuel: "Bensin", city: "Cimahi", description: "Perawatan rutin, mesin halus. Cocok untuk keluarga atau usaha kecil." },
  { title: "Suzuki Ertiga 2016", brand: "Suzuki", model: "Ertiga", year: 2016, price: 135000000, mileage: 78000, transmission: "Automatic", fuel: "Bensin", city: "Bandung", description: "Kabin 7 seater yang lega, AC dingin, cocok untuk perjalanan keluarga." },
  { title: "Wuling Confero S 2019", brand: "Wuling", model: "Confero", year: 2019, price: 110000000, mileage: 45000, transmission: "Manual", fuel: "Bensin", city: "Bekasi", description: "Ruang kabin lega dan harga terjangkau, cocok untuk keluarga maupun usaha." },
  { title: "Toyota Calya 2020", brand: "Toyota", model: "Calya", year: 2020, price: 118000000, mileage: 40000, transmission: "Manual", fuel: "Bensin", city: "Bandung", description: "LCGC irit dengan pemakaian wajar. Surat lengkap, siap pakai." },
  { title: "Honda Brio 2016", brand: "Honda", model: "Brio", year: 2016, price: 110000000, mileage: 70000, transmission: "Manual", fuel: "Bensin", city: "Jakarta", description: "City car lincah dan irit, cocok untuk dipakai harian di dalam kota." },
  { title: "Honda HR-V 2018 Hybrid", brand: "Honda", model: "HR-V", year: 2018, price: 225000000, mileage: 60000, transmission: "Automatic", fuel: "Hybrid", city: "Surabaya", description: "SUV kompak dengan konsumsi bahan bakar hemat. Body mulus dan velg original." },
  { title: "Toyota Fortuner 2021", brand: "Toyota", model: "Fortuner", year: 2021, price: 520000000, mileage: 32000, transmission: "Automatic", fuel: "Diesel", city: "Bandung", description: "SUV tangguh untuk perjalanan jauh. Kondisi terawat dan interior bersih." },
  { title: "Hyundai Creta 2022", brand: "Hyundai", model: "Creta", year: 2022, price: 285000000, mileage: 18000, transmission: "Automatic", fuel: "Bensin", city: "Jakarta", description: "SUV modern dengan kilometer rendah, kondisi hampir seperti baru." },
  { title: "Honda Civic Hatchback Turbo 2018", brand: "Honda", model: "Civic", year: 2018, price: 320000000, mileage: 50000, transmission: "Automatic", fuel: "Bensin", city: "Bandung", description: "Hatchback sporty dengan mesin turbo yang responsif. Interior terawat." },
  { title: "Toyota Avanza 2022", brand: "Toyota", model: "Avanza", year: 2022, price: 215000000, mileage: 28000, transmission: "Automatic", fuel: "Bensin", city: "Jakarta", description: "MPV keluarga generasi terbaru, kondisi terawat dan siap pakai." },
  { title: "Mitsubishi Xpander 2022", brand: "Mitsubishi", model: "Xpander", year: 2022, price: 245000000, mileage: 25000, transmission: "Automatic", fuel: "Bensin", city: "Jakarta", description: "MPV 7 seater dengan fitur lengkap dan kabin nyaman untuk keluarga." },
];

async function main() {
  // Hapus data lama supaya seed bisa dijalankan berulang kali.
  await prisma.order.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.carImage.deleteMany();
  await prisma.car.deleteMany();
  await prisma.user.deleteMany();

  const seller = await prisma.user.create({
    data: {
      name: "Penjual Demo",
      email: "penjual@demo.test",
      passwordHash: await bcrypt.hash("demo12345", 10),
      phone: "081234567890",
    },
  });

  // createdAt dibuat berurutan supaya urutan "terbaru" selalu konsisten.
  const base = Date.now() - cars.length * 60_000;
  for (const [i, car] of cars.entries()) {
    await prisma.car.create({
      data: { ...car, sellerId: seller.id, createdAt: new Date(base + i * 60_000) },
    });
  }

  console.log(`Selesai: 1 user dan ${cars.length} mobil contoh dibuat.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
