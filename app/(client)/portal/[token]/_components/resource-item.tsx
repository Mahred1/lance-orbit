type ResourceItemProps = {
  title: string
  description: string
}

const ResourceItem = ({ title, description }: ResourceItemProps) => {
  return (
    <div className="flex w-full items-center justify-between rounded-sm border border-gray-300 bg-slate-200 px-4 py-2 drop-shadow-sm">
      {/* title & description */}
      <div className="flex flex-col gap-1">
        <h3 className="text-lo-md font-semibold">{title}</h3>
        <p className="max-w-112.5 text-lo-sm leading-4 text-gray-600">
          {description}
        </p>
      </div>
    </div>
  )
}

export default ResourceItem
