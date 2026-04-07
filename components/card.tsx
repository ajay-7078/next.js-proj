'use client';


export default function Cards() {
  const data = [
    {
      id: 1,
      title: "Web Development",
      desc: "Learn HTML, CSS, JavaScript from scratch",
      price: "₹999"
    },
    {
      id: 2,
      title: "ui-ux-design",
      desc: "Design stunning interfaces with Figma and Adobe XD",
      price: "₹1499"
    },
    {
      id: 3,
      title: "Data Science",
      desc: "Master Python and Machine Learning",
      price: "₹1999"
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 p-6">
      {data.map((card) => (
        <div
          key={card.id}
          className="border rounded-xl p-5 shadow-md hover:shadow-xl transition"
        >
          <h2 className="text-xl font-bold mb-2">{card.title}</h2>
          <p className="text-gray-600 mb-4">{card.desc}</p>
          <h3 className="font-semibold mb-3">{card.price}</h3>
          <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
            Enroll Now
          </button>
        </div>
      ))}
    </div>
  );
}