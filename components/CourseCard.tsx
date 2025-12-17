import { Clock, Users, Star } from 'lucide-react'
import Link from 'next/link'
import { Course } from '@/data/courses'

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col">
        <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-6xl">
          {course.icon}
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
              course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {course.level}
            </span>
            <span className="px-2 py-1 rounded text-xs font-medium bg-primary-100 text-primary-800">
              {course.category}
            </span>
          </div>

          <h3 className="text-xl font-bold mb-2 text-gray-900">{course.title}</h3>
          <p className="text-gray-600 mb-4 flex-1">{course.description}</p>

          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users size={16} />
              <span>{course.students}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              <span>{course.rating}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <span className="text-2xl font-bold text-primary-600">${course.price}</span>
            <span className="text-sm text-gray-500">by {course.instructor}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
