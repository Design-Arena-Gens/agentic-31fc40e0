const stats = [
  { value: '15,000+', label: 'Active Students' },
  { value: '50+', label: 'Expert Courses' },
  { value: '95%', label: 'Success Rate' },
  { value: '24/7', label: 'Support Available' },
]

export default function Stats() {
  return (
    <section className="py-16 bg-primary-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-primary-100 text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
