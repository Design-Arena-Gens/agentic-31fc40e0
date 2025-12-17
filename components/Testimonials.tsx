import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Frontend Developer',
    image: '👩‍💻',
    rating: 5,
    text: 'The courses are incredibly well-structured and easy to follow. I went from knowing nothing about web development to landing my first job in just 6 months!',
  },
  {
    name: 'Michael Chen',
    role: 'Full Stack Developer',
    image: '👨‍💻',
    rating: 5,
    text: 'Best investment I\'ve made in my career. The instructors are knowledgeable and the community support is amazing.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'UI/UX Designer',
    image: '👩‍🎨',
    rating: 5,
    text: 'I love how practical the courses are. Every lesson includes real-world projects that you can add to your portfolio.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied students who have transformed their careers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
