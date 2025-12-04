// pages/dashboard/DashboardTools.tsx
import React, { useState, useCallback } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { useAgent } from '../../context/AgentContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { useNavigate } from 'react-router-dom';
import { GeneratedTool, BuiltInTool } from '../../types';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import Textarea from '../../components/Textarea';
import Label from '../../components/Label';
import Alert from '../../components/Alert';

const DashboardTools: React.FC = () => {
  const { builtInTools, generatedTools, addGeneratedTool, updateGeneratedTool, deleteGeneratedTool } = useAgent();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [currentTool, setCurrentTool] = useState<GeneratedTool | null>(null);
  const [newToolForm, setNewToolForm] = useState<Partial<GeneratedTool>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showAlert, setShowAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleEdit = useCallback((tool: GeneratedTool) => {
    setCurrentTool(tool);
    setNewToolForm(tool); // Pre-fill form with current tool data
    setIsEditing(true);
    setFormErrors({});
  }, []);

  const handleDelete = useCallback((id: string) => {
    if (window.confirm('Are you sure you want to delete this custom tool?')) {
      deleteGeneratedTool(id);
      setShowAlert({ type: 'success', message: 'Tool deleted successfully!' });
    }
  }, [deleteGeneratedTool]);

  const handleModalChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewToolForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleInputOutputChange = useCallback((index: number, field: 'inputs' | 'outputs', key: string, value: string) => {
    setNewToolForm((prev) => {
      const currentArray = [...(prev[field] || [])];
      currentArray[index] = { ...currentArray[index], [key]: value };
      return { ...prev, [field]: currentArray };
    });
  }, []);

  const addInputOutputField = useCallback((field: 'inputs' | 'outputs') => {
    setNewToolForm((prev) => {
      const currentArray = [...(prev[field] || [])];
      if (field === 'inputs') {
        currentArray.push({ id: '', label: '', type: 'text' });
      } else {
        currentArray.push({ id: '', label: '', displayType: 'text' });
      }
      return { ...prev, [field]: currentArray };
    });
  }, []);

  const removeInputOutputField = useCallback((field: 'inputs' | 'outputs', index: number) => {
    setNewToolForm((prev) => {
      const currentArray = [...(prev[field] || [])];
      currentArray.splice(index, 1);
      return { ...prev, [field]: currentArray };
    });
  }, []);

  const validateForm = useCallback(() => {
    const errors: Record<string, string> = {};
    if (!newToolForm.name?.trim()) errors.name = 'Tool name is required.';
    if (!newToolForm.description?.trim()) errors.description = 'Description is required.';
    if (!newToolForm.agentPromptTemplate?.trim()) errors.agentPromptTemplate = 'Agent prompt template is required.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }, [newToolForm]);

  const handleModalSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (currentTool && isEditing) {
      updateGeneratedTool(newToolForm as GeneratedTool);
      setShowAlert({ type: 'success', message: `Tool "${newToolForm.name}" updated successfully!` });
    } else {
      // For creating new tools directly in dashboard, though typically via AIAgentCreatorPage
      addGeneratedTool({ ...newToolForm, id: newToolForm.id || `custom-tool-${Date.now()}` } as GeneratedTool);
      setShowAlert({ type: 'success', message: `Tool "${newToolForm.name}" created successfully!` });
    }
    setIsEditing(false);
    setCurrentTool(null);
    setNewToolForm({});
  }, [isEditing, currentTool, newToolForm, updateGeneratedTool, addGeneratedTool, validateForm]);

  const closeModal = useCallback(() => {
    setIsEditing(false);
    setCurrentTool(null);
    setNewToolForm({});
    setFormErrors({});
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-extrabold text-text mb-8">Manage AI Tools</h1>

      {showAlert && (
        <Alert
          type={showAlert.type}
          message={showAlert.message}
          onClose={() => setShowAlert(null)}
          autoClose={5000}
          className="mb-6"
        />
      )}

      {/* Built-in Tools Section */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-text">Built-in Tools</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {builtInTools.map((tool) => (
            <Card key={tool.id} className="p-5 flex flex-col justify-between" hoverable onClick={() => navigate(`/tools/${tool.id}`)}>
              <div>
                <div className="mb-3 text-primary">{tool.icon}</div>
                <h3 className="text-xl font-semibold text-text mb-2">{tool.name}</h3>
                <p className="text-text-secondary text-sm">{tool.description}</p>
              </div>
              <Button variant="ghost" size="sm" className="mt-4 self-start">
                Use Tool &rarr;
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Custom Generated Tools Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-text">Custom Generated Tools</h2>
          <Button onClick={() => navigate('/agent-creator')}>
            Generate New Tool
          </Button>
        </div>
        {generatedTools.length === 0 ? (
          <div className="bg-background p-6 rounded-lg text-center text-text-secondary">
            <p className="mb-4">No custom tools generated yet.</p>
            <Button onClick={() => navigate('/agent-creator')}>
              Start Creating
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {generatedTools.map((tool) => (
              <Card key={tool.id} className="p-5 flex flex-col justify-between border-primary/50" hoverable>
                <div>
                  <div className="mb-3 text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.061.365.341.66.681.796 1.294.572 2.183 1.557 2.752 2.711.091.187.159.38.213.579.243.948.413 1.95.413 3.003V12c0 .213-.02.425-.06.635-.059.309-.158.61-.298.893C18.664 15.82 17.696 17 16.277 18c-.242.16-.407.36-.59.574l-.11.127c-.27.32-.61.58-.997.755l-.215.113c-.547.288-1.147.464-1.78.534l-.172.018a.952.952 0 0 1-.962-.892c-.08-.493.306-.92.835-.92h.007c.451 0 .855-.224 1.107-.603.37-.565.641-1.226.733-1.95.064-.537-.213-1.026-.737-1.026h-2.17c-.524 0-.796.489-.737 1.026.092.724.363 1.385.733 1.95.252.379.656.603 1.107.603h.007c.529 0 .915.427.835.92a.952.952 0 0 1-.962.892l-.172-.018c-.633-.07-1.233-.246-1.78-.534l-.215-.113c-.387-.174-.727-.435-.997-.755l-.11-.127c-.183-.214-.348-.414-.59-.574C6.304 17 5.336 15.82 4.605 14.363c-.14-.283-.239-.584-.298-.893a.95.95 0 0 1-.06-.635V12c0-1.053.17-2.055.413-3.003.054-.199.122-.392.213-.579 1.294-2.502 3.636-4.148 6.556-4.574l.213-1.281Z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-text mb-2">{tool.name}</h3>
                  <p className="text-text-secondary text-sm">{tool.description}</p>
                </div>
                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(tool)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(tool.id)}>
                    Delete
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => navigate(`/tools/${tool.id}`)}>
                    Use &rarr;
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Edit/Create Tool Modal */}
      <Modal isOpen={isEditing} onClose={closeModal} title={currentTool ? `Edit Tool: ${currentTool.name}` : 'Create New Custom Tool'}>
        <form onSubmit={handleModalSubmit}>
          <Input
            id="tool-name"
            label="Tool Name"
            name="name"
            value={newToolForm.name || ''}
            onChange={handleModalChange}
            error={formErrors.name}
            className="mb-4"
          />
          <Textarea
            id="tool-description"
            label="Description"
            name="description"
            value={newToolForm.description || ''}
            onChange={handleModalChange}
            error={formErrors.description}
            rows={3}
            className="mb-4"
          />
          <Textarea
            id="agent-prompt-template"
            label="Agent Prompt Template (Use {{input-id}} placeholders)"
            name="agentPromptTemplate"
            value={newToolForm.agentPromptTemplate || ''}
            onChange={handleModalChange}
            error={formErrors.agentPromptTemplate}
            rows={5}
            className="mb-6"
          />

          <h3 className="text-lg font-semibold text-text mb-3">Inputs</h3>
          {newToolForm.inputs?.map((input, index) => (
            <div key={index} className="flex flex-wrap gap-2 mb-3 bg-background p-3 rounded-lg border border-secondary">
              <Input
                id={`input-id-${index}`}
                label="ID"
                name="id"
                value={input.id || ''}
                onChange={(e) => handleInputOutputChange(index, 'inputs', 'id', e.target.value)}
                className="flex-1 min-w-[100px]"
              />
              <Input
                id={`input-label-${index}`}
                label="Label"
                name="label"
                value={input.label || ''}
                onChange={(e) => handleInputOutputChange(index, 'inputs', 'label', e.target.value)}
                className="flex-1 min-w-[100px]"
              />
              <div className="flex-1 min-w-[100px]">
                <Label htmlFor={`input-type-${index}`}>Type</Label>
                <select
                  id={`input-type-${index}`}
                  name="type"
                  value={input.type || 'text'}
                  onChange={(e) => handleInputOutputChange(index, 'inputs', 'type', e.target.value)}
                  className="block w-full px-4 py-2 bg-background border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                >
                  <option value="text">Text</option>
                  <option value="textarea">Textarea</option>
                  <option value="number">Number</option>
                  <option value="file">File</option>
                  <option value="select">Select</option>
                </select>
              </div>
              <Button type="button" variant="danger" size="sm" onClick={() => removeInputOutputField('inputs', index)} className="self-end mb-4">
                Remove
              </Button>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={() => addInputOutputField('inputs')} className="mb-6">
            Add Input Field
          </Button>

          <h3 className="text-lg font-semibold text-text mb-3">Outputs</h3>
          {newToolForm.outputs?.map((output, index) => (
            <div key={index} className="flex flex-wrap gap-2 mb-3 bg-background p-3 rounded-lg border border-secondary">
              <Input
                id={`output-id-${index}`}
                label="ID"
                name="id"
                value={output.id || ''}
                onChange={(e) => handleInputOutputChange(index, 'outputs', 'id', e.target.value)}
                className="flex-1 min-w-[100px]"
              />
              <Input
                id={`output-label-${index}`}
                label="Label"
                name="label"
                value={output.label || ''}
                onChange={(e) => handleInputOutputChange(index, 'outputs', 'label', e.target.value)}
                className="flex-1 min-w-[100px]"
              />
              <div className="flex-1 min-w-[100px]">
                <Label htmlFor={`output-display-type-${index}`}>Display Type</Label>
                <select
                  id={`output-display-type-${index}`}
                  name="displayType"
                  value={output.displayType || 'text'}
                  onChange={(e) => handleInputOutputChange(index, 'outputs', 'displayType', e.target.value)}
                  className="block w-full px-4 py-2 bg-background border border-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                >
                  <option value="text">Text</option>
                  <option value="code">Code</option>
                  <option value="image">Image</option>
                  <option value="list">List</option>
                  <option value="html">HTML</option>
                </select>
              </div>
              <Button type="button" variant="danger" size="sm" onClick={() => removeInputOutputField('outputs', index)} className="self-end mb-4">
                Remove
              </Button>
            </div>
          ))}
          <Button type="button" variant="secondary" size="sm" onClick={() => addInputOutputField('outputs')} className="mb-6">
            Add Output Display
          </Button>

          <div className="flex justify-end gap-3 mt-8">
            <Button type="button" variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {isEditing ? 'Save Changes' : 'Create Tool'}
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

export default DashboardTools;