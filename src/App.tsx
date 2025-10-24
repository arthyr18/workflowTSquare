import {
  Plus,
  MessageSquare,
  User,
  Settings,
  Moon,
  Copy,
  Undo2,
  Redo2,
  Search,
  List,
  ZoomIn,
  ZoomOut,
  Hand,
  Send,
  Grid,
  ChevronDown,
  Mail,
  Clock,
  Webhook,
  Filter,
  ListOrdered,
  CopyX,
  SplitSquareHorizontal,
  Smartphone,
  Bell,
  Home,
  X,
  ChevronRight,
  Upload,
  Check,
} from "lucide-react";
import { useState } from "react";

// Define the interface for section items
interface SectionItem {
  icon: any;
  title: string;
  desc: string;
  onClick?: () => void; // Make onClick optional
}

function App() {
  const [snapToGrid, setSnapToGrid] = useState(false);
  const [open, setOpen] = useState<string | null>("Trigger");
  const [inactive, setInactive] = useState(true);
  const [currentView, setCurrentView] = useState("home");
  const [showAddWorkflowModal, setShowAddWorkflowModal] = useState(false);
  const [newWorkflowName, setNewWorkflowName] = useState("");
  const [showMessageReceiveModal, setShowMessageReceiveModal] = useState(false);
  const [showMessageSendModal, setShowMessageSendModal] = useState(false);
  const [messageSendStep, setMessageSendStep] = useState(1); // 1: Basic, 2: Template
  const [messageSendData, setMessageSendData] = useState({
    channel: "WhatsApp",
    from: "+91 99999 99999",
    recipient: "Select contacts(Original Sender)",
    message: "",
    useTemplate: false,
    template: "Select",
    sendTo: "Select contacts(Original Sender)",
    headerVariables: [],
    bodyVariables: [
      { id: 1, type: "Select", value: "" },
      { id: 2, type: "Select", value: "" }
    ],
    // Email specific fields
    to: "Original Contact",
    subject: "{{Effect_Name}} your order invoice",
    emailFrom: "Select",
    emailTo: "Select"
  });

  const [messageReceiveData, setMessageReceiveData] = useState({
    channel: "WhatsApp",
    triggerOn: "Messages",
    keyword: "",
    filter: "Contains",
    from: "",
    sender: "Any contacts",
    criteria: ""
  });

  const toggle = (section: string) => {
    setOpen(open === section ? null : section);
  };

  const handleAddWorkflow = () => {
    if (newWorkflowName.trim()) {
      console.log("Creating new workflow:", newWorkflowName);
      setShowAddWorkflowModal(false);
      setNewWorkflowName("");
      setCurrentView("workflow");
    }
  };

  const handleMessageReceiveClick = () => {
    setShowMessageReceiveModal(true);
  };

  const handleMessageSendClick = () => {
    setShowMessageSendModal(true);
    setMessageSendStep(1);
  };

  const handleMessageReceiveSave = () => {
    console.log("Message Receive settings saved:", messageReceiveData);
    setShowMessageReceiveModal(false);
  };

  const handleMessageSendSave = () => {
    console.log("Message Send settings saved:", messageSendData);
    setShowMessageSendModal(false);
    setMessageSendStep(1);
  };

  const handleMessageSendNext = () => {
    if (messageSendStep === 1 && messageSendData.useTemplate) {
      setMessageSendStep(2);
    } else {
      handleMessageSendSave();
    }
  };

  // Define sections with proper typing
  const sections: { [key: string]: SectionItem[] } = {
    Trigger: [
      { 
        icon: Mail, 
        title: "Message Receive", 
        desc: "Trigger for the WhatsApp",
        onClick: handleMessageReceiveClick
      },
      { 
        icon: Send, 
        title: "Message Send", 
        desc: "Trigger for the Email",
        onClick: handleMessageSendClick
      },
      { 
        icon: Clock, 
        title: "Schedule", 
        desc: "Trigger for the schedule"
      },
      { 
        icon: Webhook, 
        title: "Webhook", 
        desc: "Trigger for the Webhook"
      },
    ],
    Conditions: [
      { 
        icon: Filter, 
        title: "Filter", 
        desc: "Remove items matching a condition"
      },
      { 
        icon: ListOrdered, 
        title: "Limit", 
        desc: "Restrict the number of items"
      },
      { 
        icon: CopyX, 
        title: "Remove Duplicates", 
        desc: "Delete items with matching field values"
      },
      { 
        icon: SplitSquareHorizontal, 
        title: "Split Out", 
        desc: "Turn a list into separate items"
      },
    ],
    Actions: [
      { 
        icon: Smartphone, 
        title: "WhatsApp", 
        desc: "Send a WhatsApp message"
      },
      { 
        icon: Mail, 
        title: "Email", 
        desc: "Send an Email"
      },
      { 
        icon: Webhook, 
        title: "Webhook", 
        desc: "Trigger Webhook action"
      },
    ],
  };

  // Home page content
  const renderHomePage = () => (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <header className="px-6 py-4 border-b bg-white">
        <h1 className="text-lg font-semibold">Workflow</h1>
        <p className="text-sm text-gray-500">Here's an overview of your workflows</p>
      </header>

      {/* Search Bar and Filters */}
      <div className="p-6 bg-white border-b">
        <div className="flex gap-4 items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-lg border px-3 py-2 pl-10 text-sm focus:ring focus:ring-blue-200"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>RK</span>
            <span>•</span>
            <span>Filters</span>
          </div>
          <button 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 flex items-center gap-2"
            onClick={() => setShowAddWorkflowModal(true)}
          >
            <Plus className="w-4 h-4" />
            Add Workflow
          </button>
        </div>
      </div>

      {/* Workflow List */}
      <div className="flex-1 p-6">
        <div className="bg-white rounded-lg shadow">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b bg-gray-50 text-sm font-medium text-gray-600">
            <div className="col-span-1"></div>
            <div className="col-span-4">Workflow Name</div>
            <div className="col-span-4">Created By</div>
            <div className="col-span-3">Status</div>
          </div>

          {/* Workflow Items */}
          {[
            { name: "Workflow 1", user: "User1", status: "Active" },
            { name: "Workflow 2", user: "", status: "" },
            { name: "Workflow 3", user: "", status: "This is a sample for subheading." },
            { name: "Workflow 4", user: "", status: "Type segment name" },
            { name: "Workflow 5", user: "", status: "Cancel Save" },
            { name: "Workflow 6", user: "", status: "" },
            { name: "Workflow 7", user: "User3", status: "Active" },
            { name: "Workflow 8", user: "User4", status: "Active" },
            { name: "Workflow 9", user: "User3", status: "Active" },
          ].map((workflow, index) => (
            <div key={index} className="grid grid-cols-12 gap-4 px-4 py-3 border-b hover:bg-gray-50 items-center">
              <div className="col-span-1 flex items-center">
                <input type="checkbox" className="rounded border-gray-300" />
              </div>
              <div className="col-span-4 text-sm font-medium">{workflow.name}</div>
              <div className="col-span-4 text-sm text-gray-600">{workflow.user}</div>
              <div className="col-span-3">
                {workflow.status === "Active" ? (
                  <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">
                    {workflow.status}
                  </span>
                ) : (
                  <span className="text-xs text-gray-500">{workflow.status}</span>
                )}
              </div>
            </div>
          ))}

          {/* Pagination */}
          <div className="px-4 py-3 border-t bg-gray-50 flex justify-between items-center">
            <button className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded hover:bg-gray-200">
              Previous
            </button>
            <div className="flex gap-1">
              {[1, 2, 3, "...", 8, 9, 10].map((item, index) => (
                <button
                  key={index}
                  className={`w-8 h-8 text-sm rounded flex items-center justify-center ${
                    item === 1 
                      ? "bg-blue-600 text-white" 
                      : "text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <button className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded hover:bg-gray-200">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Workflow editor content
  const renderWorkflowEditor = () => (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b bg-white">
        <div>
          <h1 className="text-lg font-semibold">Workflow 1</h1>
          <p className="text-sm text-gray-500">
            Here's an edit section of your workflow
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center text-gray-600 text-sm gap-2 cursor-pointer">
            Inactive
            <div
              className={`w-10 h-5 flex items-center rounded-full p-0.5 transition ${
                inactive ? "bg-gray-300" : "bg-blue-500"
              }`}
              onClick={() => setInactive(!inactive)}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full shadow transform transition ${
                  inactive ? "translate-x-0" : "translate-x-5"
                }`}
              />
            </div>
          </label>
          <Undo2 className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <Redo2 className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <button className="px-4 py-1.5 rounded bg-blue-600 text-white text-sm hover:bg-blue-700">
            Save
          </button>
        </div>
      </header>

      {/* Workflow Area */}
      <div
        className="flex-1 flex items-center justify-center relative"
        style={{
          backgroundImage: snapToGrid
            ? `
              linear-gradient(to right, #f3f4f6 1px, transparent 1px),
              linear-gradient(to bottom, #f3f4f6 1px, transparent 1px)
            `
            : "none",
          backgroundSize: "4px 4px",
        }}
      >
        {/* Center Create Workflow Button */}
        <button className="flex flex-col items-center text-gray-600 hover:text-gray-800">
          <div className="w-12 h-12 flex items-center justify-center rounded-2xl border-2 border-dashed border-gray-400">
            <Plus className="w-6 h-6" />
          </div>
          <span className="mt-2 text-sm">Create new workflow</span>
        </button>

        {/* Floating buttons (top right) */}
        <div className="absolute right-4 top-4 flex flex-col gap-3">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200">
            <Plus className="w-5 h-5 text-gray-600" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200">
            <Copy className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Bottom Toolbar */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 bg-white px-4 py-2 rounded-lg shadow-md border">
          <Send className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <Hand className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <ZoomIn className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <ZoomOut className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <Search className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <List className="w-5 h-5 text-gray-600 cursor-pointer hover:bg-gray-100 p-1 rounded" />
          <button
            onClick={() => setSnapToGrid(!snapToGrid)}
            className={`w-8 h-8 flex items-center justify-center rounded ${
              snapToGrid
                ? "bg-blue-100 text-blue-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  // Add Workflow Modal
  const renderAddWorkflowModal = () => {
    if (!showAddWorkflowModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg w-96 max-w-md">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-semibold">Create New Workflow</h3>
            <button 
              onClick={() => setShowAddWorkflowModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Workflow Name
              </label>
              <input
                type="text"
                value={newWorkflowName}
                onChange={(e) => setNewWorkflowName(e.target.value)}
                placeholder="Enter workflow name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleAddWorkflow();
                  }
                }}
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 p-4 border-t">
            <button
              onClick={() => setShowAddWorkflowModal(false)}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleAddWorkflow}
              disabled={!newWorkflowName.trim()}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed"
            >
              Create Workflow
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Message Receive Modal
  const renderMessageReceiveModal = () => {
    if (!showMessageReceiveModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h1 className="text-xl font-semibold">Message Receive</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-medium">WhatsApp</span>
                <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">Trigger</span>
              </div>
            </div>
            <button 
              onClick={() => setShowMessageReceiveModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-6">
            {/* Channel Section - Updated to match screenshot */}
            <div>
              <h3 className="text-lg font-medium mb-3">Channel</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: "WhatsApp", selected: true, hint: "This is a hint text to help user." },
                  { name: "Email", selected: false },
                  { name: "Telegram", selected: false },
                  { name: "Instagram", selected: false },
                  { name: "Facebook", selected: false },
                  { name: "SMS", selected: false }
                ].map((channel) => (
                  <button
                    key={channel.name}
                    onClick={() => setMessageReceiveData({...messageReceiveData, channel: channel.name})}
                    className={`p-3 border rounded-lg text-left hover:bg-gray-50 transition-colors ${
                      messageReceiveData.channel === channel.name ? "border-blue-500 bg-blue-50" : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{channel.name}</span>
                      {messageReceiveData.channel === channel.name && (
                        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                    {channel.hint && (
                      <div className="text-xs text-gray-500 mt-2">{channel.hint}</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Trigger On Section */}
            <div>
              <h3 className="text-lg font-medium mb-3">Trigger on</h3>
              <select 
                value={messageReceiveData.triggerOn}
                onChange={(e) => setMessageReceiveData({...messageReceiveData, triggerOn: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="Messages">Messages</option>
                <option value="Account Review Update">Account Review Update</option>
                <option value="Account Update">Account Update</option>
                <option value="Business Capability Update">Business Capability Update</option>
                <option value="Message Template Quality Update">Message Template Quality Update</option>
                <option value="Message Template Status Update">Message Template Status Update</option>
                <option value="Phone Number Name Update">Phone Number Name Update</option>
                <option value="Phone Number Quality Update">Phone Number Quality Update</option>
              </select>
              <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
            </div>

            {/* Filter Section */}
            <div>
              <h3 className="text-lg font-medium mb-3">Filter</h3>
              <select 
                value={messageReceiveData.filter}
                onChange={(e) => setMessageReceiveData({...messageReceiveData, filter: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="Select">Select</option>
                <option value="Contains">Contains</option>
                <option value="Equals">Equals</option>
                <option value="Starts with">Starts with</option>
                <option value="Regex">Regex</option>
              </select>
              <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
            </div>

            {/* From Section */}
            <div>
              <h3 className="text-lg font-medium mb-3">From</h3>
              <select 
                value={messageReceiveData.from}
                onChange={(e) => setMessageReceiveData({...messageReceiveData, from: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="Select">Select</option>
                <option value="+91 99999 99999">+91 99999 99999</option>
                <option value="+91 88888 88888">+91 88888 88888</option>
                <option value="+91 77777 77777">+91 77777 77777</option>
              </select>
              <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
            </div>

            {/* Sender Section */}
            <div>
              <h3 className="text-lg font-medium mb-3">Sender</h3>
              <select 
                value={messageReceiveData.sender}
                onChange={(e) => setMessageReceiveData({...messageReceiveData, sender: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="Select">Select</option>
                <option value="Any contacts">Any contacts</option>
                <option value="Known contacts">Known contacts</option>
                <option value="Unknown contacts">Unknown contacts</option>
                <option value="Segments">Segments</option>
                <option value="Lists">Lists</option>
                <option value="Tag">Tag</option>
              </select>
            </div>

            {/* Criteria Section - Only show when Sender is Segments */}
            {messageReceiveData.sender === "Segments" && (
              <div>
                <h3 className="text-lg font-medium mb-3">Criteria</h3>
                <select 
                  value={messageReceiveData.criteria}
                  onChange={(e) => setMessageReceiveData({...messageReceiveData, criteria: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="">Select</option>
                  <option value="Segment 1">Segment 1</option>
                  <option value="Segment 2">Segment 2</option>
                  <option value="Segment 3">Segment 3</option>
                </select>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end gap-3 p-6 border-t">
            <button
              onClick={() => setShowMessageReceiveModal(false)}
              className="px-6 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleMessageReceiveSave}
              className="px-6 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Message Send Modal
  const renderMessageSendModal = () => {
    if (!showMessageSendModal) return null;

    const renderWhatsAppStep1 = () => (
      <>
        {/* Channel Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Channel</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { name: "WhatsApp", selected: true, hint: "This is a hint text to help user." },
              { name: "Email", selected: false },
              { name: "Telegram", selected: false },
              { name: "Instagram", selected: false },
              { name: "Facebook", selected: false },
              { name: "SMS", selected: false }
            ].map((channel) => (
              <button
                key={channel.name}
                onClick={() => setMessageSendData({...messageSendData, channel: channel.name})}
                className={`p-3 border rounded-lg text-left hover:bg-gray-50 transition-colors ${
                  messageSendData.channel === channel.name ? "border-blue-500 bg-blue-50" : "border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{channel.name}</span>
                  {messageSendData.channel === channel.name && (
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                {channel.hint && (
                  <div className="text-xs text-gray-500 mt-2">{channel.hint}</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* From Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">From</h3>
          <select 
            value={messageSendData.from}
            onChange={(e) => setMessageSendData({...messageSendData, from: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <option value="+91 99999 99999">+91 99999 99999</option>
            <option value="+91 88888 88888">+91 88888 88888</option>
            <option value="+91 77777 77777">+91 77777 77777</option>
          </select>
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Recipient Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Recipient Phone Number</h3>
          <select 
            value={messageSendData.recipient}
            onChange={(e) => setMessageSendData({...messageSendData, recipient: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <option value="Select contacts(Original Sender)">Select contacts(Original Sender)</option>
            <option value="+91 99999 99999">+91 99999 99999</option>
            <option value="+91 88888 88888">+91 88888 88888</option>
          </select>
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Message Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Message</h3>
          <textarea
            value={messageSendData.message}
            onChange={(e) => setMessageSendData({...messageSendData, message: e.target.value})}
            placeholder="Type a message"
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          />
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Use Template Section */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <input
              type="checkbox"
              id="useTemplate"
              checked={messageSendData.useTemplate}
              onChange={(e) => setMessageSendData({...messageSendData, useTemplate: e.target.checked})}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="useTemplate" className="text-sm font-medium">
              Use Template
            </label>
          </div>
          <p className="text-xs text-gray-500">This is a hint text to help user.</p>
        </div>
      </>
    );

    const renderEmailStep1 = () => (
      <>
        {/* Channel Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Channel</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { name: "Email", selected: true, hint: "This is a hint text to help user." },
              { name: "WhatsApp", selected: false },
              { name: "Telegram", selected: false },
              { name: "Instagram", selected: false },
              { name: "Facebook", selected: false },
              { name: "SMS", selected: false }
            ].map((channel) => (
              <button
                key={channel.name}
                onClick={() => setMessageSendData({...messageSendData, channel: channel.name})}
                className={`p-3 border rounded-lg text-left hover:bg-gray-50 transition-colors ${
                  messageSendData.channel === channel.name ? "border-blue-500 bg-blue-50" : "border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{channel.name}</span>
                  {messageSendData.channel === channel.name && (
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                {channel.hint && (
                  <div className="text-xs text-gray-500 mt-2">{channel.hint}</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* From Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">From</h3>
          <div className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg bg-white">
            <Check className="w-4 h-4 text-green-600" />
            <span className="text-sm">Select</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* To Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">To</h3>
          <div className="space-y-2">
            {["Original Contact", "Original Agent", "Custom address"].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <input
                  type="radio"
                  id={`to-${option}`}
                  name="to"
                  value={option}
                  checked={messageSendData.to === option}
                  onChange={(e) => setMessageSendData({...messageSendData, to: e.target.value})}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor={`to-${option}`} className="text-sm">
                  {option}
                </label>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Subject Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Subject</h3>
          <input
            type="text"
            value={messageSendData.subject}
            onChange={(e) => setMessageSendData({...messageSendData, subject: e.target.value})}
            placeholder="{{Effect_Name}} your order invoice"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Message Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Message</h3>
          <textarea
            value={messageSendData.message}
            onChange={(e) => setMessageSendData({...messageSendData, message: e.target.value})}
            placeholder="Type a message"
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
          />
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Use Template Section */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <input
              type="checkbox"
              id="useTemplate"
              checked={messageSendData.useTemplate}
              onChange={(e) => setMessageSendData({...messageSendData, useTemplate: e.target.checked})}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="useTemplate" className="text-sm font-medium">
              Use Template
            </label>
          </div>
          <p className="text-xs text-gray-500">This is a hint text to help user.</p>
        </div>
      </>
    );

    const renderTemplateStep = () => (
      <>
        {/* Template Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Template</h3>
          <select 
            value={messageSendData.template}
            onChange={(e) => setMessageSendData({...messageSendData, template: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <option value="Select">Select</option>
            <option value="Template1">Template1</option>
            <option value="Template2">Template2</option>
            <option value="Template3">Template3</option>
          </select>
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Send To Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Send To</h3>
          <select 
            value={messageSendData.sendTo}
            onChange={(e) => setMessageSendData({...messageSendData, sendTo: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          >
            <option value="Select contacts(Original Sender)">Select contacts(Original Sender)</option>
            <option value="+91 99999 99999">+91 99999 99999</option>
            <option value="+91 88888 88888">+91 88888 88888</option>
          </select>
          <p className="text-xs text-gray-500 mt-2">This is a hint text to help user.</p>
        </div>

        {/* Header Variables Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Header Variables</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 cursor-pointer transition-colors">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-500 mt-1">JPEG, PNG, JPG or GIF (max. 5MB)</p>
          </div>
        </div>

        {/* Body Variables Section */}
        <div>
          <h3 className="text-lg font-medium mb-3">Body Variables</h3>
          <div className="space-y-3">
            {messageSendData.bodyVariables.map((variable) => (
              <div key={variable.id} className="flex items-center gap-3">
                <span className="text-sm font-medium w-12">{`{(${variable.id})}`}</span>
                <select 
                  value={variable.type}
                  onChange={(e) => {
                    const updatedVariables = messageSendData.bodyVariables.map(v => 
                      v.id === variable.id ? {...v, type: e.target.value} : v
                    );
                    setMessageSendData({...messageSendData, bodyVariables: updatedVariables});
                  }}
                  className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                >
                  <option value="Select">Select</option>
                  <option value="Dynamic">Dynamic</option>
                  <option value="Static">Static</option>
                </select>
                {variable.type !== "Select" && (
                  <input
                    type="text"
                    placeholder={variable.type === "Dynamic" ? "First Name" : "Customer"}
                    className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </>
    );

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h1 className="text-xl font-semibold">Send Message</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-medium">{messageSendData.channel}</span>
                <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">Action</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setShowMessageSendModal(false);
                setMessageSendStep(1);
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6 space-y-6">
            {messageSendStep === 1 ? (
              messageSendData.channel === "WhatsApp" ? renderWhatsAppStep1() : renderEmailStep1()
            ) : (
              renderTemplateStep()
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end gap-3 p-6 border-t">
            <button
              onClick={() => {
                if (messageSendStep === 1) {
                  setShowMessageSendModal(false);
                } else {
                  setMessageSendStep(1);
                }
              }}
              className="px-6 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleMessageSendNext}
              className="px-6 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {messageSendStep === 1 ? (messageSendData.useTemplate ? 'Next' : 'Save') : 'Save'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-16 h-screen flex flex-col justify-between items-center py-4 border-r bg-white">
        {/* Top Icons */}
        <div className="flex flex-col gap-4 items-center mt-2">
          <div className="w-10 h-10 rounded-full bg-purple-400" />
          <Home 
            className={`w-6 h-6 cursor-pointer ${
              currentView === "home" ? "text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setCurrentView("home")}
          />
          <MessageSquare 
            className={`w-6 h-6 cursor-pointer ${
              currentView === "workflow" ? "text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setCurrentView("workflow")}
          />
          <User className="w-6 h-6 text-gray-500 cursor-pointer hover:text-blue-600" />
          <Bell className="w-6 h-6 text-gray-500 cursor-pointer hover:text-blue-600" />
          <Copy className="w-6 h-6 text-gray-500 cursor-pointer hover:text-blue-600" />
        </div>

        {/* Bottom Icons - All icons in bottom section */}
        <div className="flex flex-col items-center gap-4">
          <Settings className="w-6 h-6 text-gray-500 cursor-pointer hover:text-blue-600" />
          <img
            src="https://randomuser.me/api/portraits/women/45.jpg"
            alt="profile"
            className="w-8 h-8 rounded-full border"
          />
          <Moon className="w-6 h-6 text-gray-500 cursor-pointer hover:text-blue-600" />
        </div>
      </aside>

      {/* Main Content */}
      {currentView === "home" ? renderHomePage() : renderWorkflowEditor()}

      {/* Right Panel - Only show in workflow editor */}
      {currentView === "workflow" && (
        <aside className="w-72 border-l bg-blue-50 p-4 flex flex-col gap-4 overflow-y-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-lg border px-3 py-2 pl-10 text-sm focus:ring focus:ring-blue-200"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>

          {Object.entries(sections).map(([section, items]) => (
            <div key={section} className="bg-white rounded-lg shadow">
              <div
                onClick={() => toggle(section)}
                className="flex items-center justify-between px-3 py-2 cursor-pointer"
              >
                <span className="font-medium">
                  {section} ({items.length})
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    open === section ? "rotate-180" : ""
                  }`}
                />
              </div>
              {open === section && (
                <div className="px-2 pb-2">
                  {items.map((item) => (
                    <div
                      key={item.title}
                      onClick={item.onClick}
                      className={`flex items-start gap-3 px-2 py-2 rounded-md hover:bg-gray-50 ${
                        item.onClick ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <item.icon className="w-5 h-5 text-gray-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </aside>
      )}

      {/* Add Workflow Modal */}
      {renderAddWorkflowModal()}

      {/* Message Receive Modal */}
      {renderMessageReceiveModal()}

      {/* Message Send Modal */}
      {renderMessageSendModal()}
    </div>
  );
}

export default App;