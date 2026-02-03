export default function SummaryCards({ samples }) {
  const samplesCollected = samples.filter(s => s.pickupStatus === 'collected').length;
  const samplesSentToLab = samples.filter(s => s.pickupStatus === 'sent_to_lab').length;
  const pendingPickup = samples.filter(s => s.pickupStatus === 'pending_pickup').length;

  const cards = [
    {
      title: 'Samples Collected',
      count: samplesCollected,
      gradient: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
      icon: '🧪'
    },
    {
      title: 'Samples Sent to Main Lab',
      count: samplesSentToLab,
      gradient: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
      icon: '🚚'
    },
    {
      title: 'Pending Pickup',
      count: pendingPickup,
      gradient: 'bg-gradient-to-br from-orange-500 to-orange-600',
      icon: '⏳'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.gradient} p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-transform cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium opacity-90 uppercase tracking-wider">
                {card.title}
              </p>
              <h3 className="text-4xl font-bold mt-2">{card.count}</h3>
              <p className="text-xs opacity-80 mt-1">
                Updated in real-time
              </p>
            </div>
            <div className="text-4xl opacity-80">
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}