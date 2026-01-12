export function RealProblem() {
  const problems = [
    "CRM, CDP, and marketing automation are implemented, but revenue impact is unclear",
    "Marketing data does not translate into pipeline quality or sales confidence",
    "Sales teams work around the CRM instead of through it",
    "Customer data is fragmented across systems",
    "Reporting shows activity, not revenue causality",
    "Attribution models exist but don't drive actual decisions"
  ];

  return (
    <section className="py-20 md:py-28 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-slate-900 mb-6">
            Why MarTech ROI Breaks Down
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-4xl">
            Common patterns we see across scaling marketing and technology teams:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="p-8 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                  {problem}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="max-w-4xl mt-12 p-8 md:p-10 bg-slate-50 border-l-2 border-primary rounded">
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-2">
            The issue is not tooling.
          </p>
          <p className="text-lg md:text-xl text-slate-900 leading-relaxed">
            The issue is how the stack is designed, connected, and operated.
          </p>
        </div>
      </div>
    </section>
  );
}