import { ResilientImage } from '../ui/ResilientImage';

export function FacultySection({ faculty }) {
  return (<section id="faculty" className="py-16 bg-soft border-b border-navy/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-2xl mb-10 space-y-2">
      <p className="text-sm font-semibold text-teal">Faculty</p>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy">
      Instructional Standards
      </h2>
    </div>

    {faculty.length === 0 ? (<div className="p-6 sm:p-8 rounded-xl bg-white border border-navy/10 max-w-3xl">
      <p className="text-sm sm:text-base leading-relaxed text-navy/80">
        Verified faculty assignments are published directly from our
        approved cohort roster prior to batch commencement. NexLearn only
        lists confirmed instructors supplied through verified academic
        records.
      </p>
      </div>) : (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {faculty.map((member) => (<div key={member.id} className="p-6 rounded-xl bg-white border border-navy/10 space-y-4">
        {member.imageUrl && (<ResilientImage src={member.imageUrl} alt={member.name} fallbackTitle={member.name} className="w-16 h-16 rounded-lg object-cover"/>)}
        <div>
          <h3 className="text-lg font-bold text-navy">
          {member.name}
          </h3>
          <p className="text-sm font-medium text-teal">
          {member.role}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-navy/80">
          {member.bio}
        </p>
        </div>))}
      </div>)}
    </div>
  </section>);
}
