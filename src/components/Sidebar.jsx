const Sidebar = () => {
    return (
      <div className="w-64 bg-white border-r border-gray-200 p-4 text-sm">
        
        <h2 className="font-semibold mb-6">Workspace</h2>
  
        <div className="text-xs text-gray-400 mb-2">MY PROJECTS</div>
        <ul className="space-y-2 mb-6">
          <li className="hover:bg-gray-100 p-2 rounded">Agents</li>
          <li className="hover:bg-gray-100 p-2 rounded">AI Models</li>
          <li className="hover:bg-gray-100 p-2 rounded">Library</li>
        </ul>
  
        <div className="text-xs text-gray-400 mb-2">ORCHESTRATE</div>
        <ul className="space-y-2 mb-6">
          <li className="hover:bg-gray-100 p-2 rounded">Published</li>
          <li className="hover:bg-gray-100 p-2 rounded">Machines</li>
          <li className="hover:bg-gray-100 p-2 rounded">Queues</li>
          <li className="hover:bg-gray-100 p-2 rounded">Triggers</li>
          <li className="hover:bg-gray-100 p-2 rounded">Jobs</li>
          <li className="hover:bg-gray-100 p-2 rounded">Executions</li>
        </ul>
  
        <div className="text-xs text-gray-400 mb-2">DATA</div>
        <ul className="space-y-2">
          <li className="bg-indigo-50 text-indigo-600 p-2 rounded">
            Knowledge Base
          </li>
          <li className="hover:bg-gray-100 p-2 rounded">Key Store</li>
        </ul>
      </div>
    );
  };
  
  export default Sidebar;