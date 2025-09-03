import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Code, Play, Download, ExternalLink } from 'lucide-react';
import CodeSnippet from '../components/CodeSnippet';

const Resources: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Resources' },
    { id: 'ai', label: 'AI & Machine Learning' },
    { id: 'python', label: 'Python Development' },
    { id: 'algorithms', label: 'Algorithms & Data Structures' },
    { id: 'fullstack', label: 'Full-Stack Development' },
  ];

  const resources = [
    {
      id: 1,
      title: 'Neural Network Implementation in Python',
      category: 'ai',
      type: 'tutorial',
      description: 'Step-by-step guide to building neural networks from scratch using NumPy.',
      tags: ['Python', 'Neural Networks', 'NumPy'],
      content: `import numpy as np

class NeuralNetwork:
    def __init__(self, input_size, hidden_size, output_size):
        self.W1 = np.random.randn(input_size, hidden_size) * 0.5
        self.b1 = np.zeros((1, hidden_size))
        self.W2 = np.random.randn(hidden_size, output_size) * 0.5
        self.b2 = np.zeros((1, output_size))
    
    def sigmoid(self, x):
        return 1 / (1 + np.exp(-np.clip(x, -250, 250)))
    
    def forward(self, X):
        self.z1 = np.dot(X, self.W1) + self.b1
        self.a1 = self.sigmoid(self.z1)
        self.z2 = np.dot(self.a1, self.W2) + self.b2
        self.a2 = self.sigmoid(self.z2)
        return self.a2

# Example usage
nn = NeuralNetwork(2, 4, 1)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
output = nn.forward(X)
print(output)`
    },
    {
      id: 2,
      title: 'Binary Search Tree Implementation',
      category: 'algorithms',
      type: 'code',
      description: 'Complete BST implementation with insertion, deletion, and traversal methods.',
      tags: ['Data Structures', 'Binary Trees', 'Algorithms'],
      content: `class TreeNode:
    def __init__(self, val=0):
        self.val = val
        self.left = None
        self.right = None

class BinarySearchTree:
    def __init__(self):
        self.root = None
    
    def insert(self, val):
        self.root = self._insert_recursive(self.root, val)
    
    def _insert_recursive(self, node, val):
        if not node:
            return TreeNode(val)
        
        if val < node.val:
            node.left = self._insert_recursive(node.left, val)
        else:
            node.right = self._insert_recursive(node.right, val)
        
        return node
    
    def inorder_traversal(self, node=None, result=None):
        if result is None:
            result = []
        if node is None:
            node = self.root
        
        if node:
            self.inorder_traversal(node.left, result)
            result.append(node.val)
            self.inorder_traversal(node.right, result)
        
        return result

# Example usage
bst = BinarySearchTree()
values = [5, 3, 7, 2, 4, 6, 8]
for val in values:
    bst.insert(val)

print("Inorder traversal:", bst.inorder_traversal())`
    },
    {
      id: 3,
      title: 'REST API with Express and TypeScript',
      category: 'fullstack',
      type: 'tutorial',
      description: 'Building a robust REST API with Express.js and TypeScript for modern web applications.',
      tags: ['TypeScript', 'Express.js', 'REST API', 'Node.js'],
      content: `import express, { Request, Response } from 'express';
import cors from 'cors';

interface User {
  id: string;
  name: string;
  email: string;
}

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let users: User[] = [
  { id: '1', name: 'Rithika Joshi', email: 'rithika@example.com' }
];

// Get all users
app.get('/api/users', (req: Request, res: Response) => {
  res.json(users);
});

// Get user by ID
app.get('/api/users/:id', (req: Request, res: Response) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

// Create new user
app.post('/api/users', (req: Request, res: Response) => {
  const { name, email } = req.body;
  const newUser: User = {
    id: Date.now().toString(),
    name,
    email
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});`
    },
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = activeCategory === 'all' || resource.category === activeCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Resource Center
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          A curated collection of AI tutorials, code snippets, and development resources to accelerate your learning journey
        </p>
      </motion.div>

      {/* Search and Filters */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search resources, tutorials, code snippets..."
              className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-400/50 focus:ring-2 focus:ring-purple-400/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredResources.map((resource, index) => (
          <motion.div
            key={resource.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-400/40 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-2">
                {resource.type === 'tutorial' ? (
                  <BookOpen className="h-5 w-5 text-purple-400" />
                ) : (
                  <Code className="h-5 w-5 text-purple-400" />
                )}
                <span className="text-sm text-purple-300 font-medium capitalize">
                  {resource.type}
                </span>
              </div>
              <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors opacity-0 group-hover:opacity-100">
                <ExternalLink className="h-4 w-4 text-gray-300" />
              </button>
            </div>

            <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-300 transition-colors">
              {resource.title}
            </h3>
            
            <p className="text-gray-400 mb-4 leading-relaxed">
              {resource.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {resource.tags.map((tag, tagIndex) => (
                <span
                  key={tagIndex}
                  className="px-2 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            <CodeSnippet code={resource.content} language="python" />

            <div className="flex gap-2 mt-4">
              <button className="flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300">
                <Play className="h-4 w-4 mr-2" />
                Run Code
              </button>
              <button className="flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Download
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No resources found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Resources;