import { courses } from '@/data/courses'
import { Clock, Users, Award, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export async function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id.toString(),
  }))
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const course = courses.find(c => c.id.toString() === params.id)

  if (!course) {
    return <div>Course not found</div>
  }

  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                course.level === 'Beginner' ? 'bg-green-500' :
                course.level === 'Intermediate' ? 'bg-yellow-500' : 'bg-red-500'
              }`}>
                {course.level}
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-white/20">
                {course.category}
              </span>
            </div>
            <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl mb-6">{course.description}</p>

            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={20} />
                <span>{course.students} students</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={20} />
                <span>{course.lessons} lessons</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold">${course.price}</span>
              <button className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Enroll Now
              </button>
            </div>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
                <ul className="space-y-3">
                  {course.learningPoints?.map((point, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Course Instructor</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">{course.instructor}</h3>
                  <p className="text-gray-600">
                    Expert instructor with years of industry experience in web development.
                  </p>
                </div>

                <div className="mt-6">
                  <h2 className="text-2xl font-bold mb-4">Course Details</h2>
                  <div className="space-y-2 text-gray-700">
                    <p><strong>Duration:</strong> {course.duration}</p>
                    <p><strong>Lessons:</strong> {course.lessons}</p>
                    <p><strong>Level:</strong> {course.level}</p>
                    <p><strong>Language:</strong> English</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href="/courses" className="text-primary-600 hover:text-primary-700 font-medium">
            ← Back to All Courses
          </Link>
        </div>
      </div>
    </div>
  )
}
