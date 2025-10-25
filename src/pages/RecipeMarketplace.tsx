import React, { useState } from 'react';
import { Search, Filter, Star, DollarSign, Clock, Users } from 'lucide-react';
import { RecipeCard } from '../components/RecipeCard';

interface RecipeMarketplaceProps {
  onNavigate: (page: string) => void;
}

const mockRecipes = [
  {
    id: 'recipe-1',
    title: 'Authentic Carbonara Recipe',
    description: 'Complete recipe with Chef Maria\'s secret techniques for the perfect carbonara',
    price: 3,
    hostName: 'Chef Maria',
    hostAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    rating: 4.9,
    purchases: 156,
    cookTime: 20,
    difficulty: 'Medium',
    category: 'Italian',
    ingredients: [
      '400g spaghetti',
      '200g guanciale',
      '4 large eggs',
      '100g Pecorino Romano',
      'Black pepper',
      'Sea salt'
    ],
    steps: [
      'Bring a large pot of salted water to boil',
      'Cut guanciale into small cubes',
      'Whisk eggs with grated cheese',
      'Cook pasta until al dente',
      'Render fat from guanciale',
      'Combine everything off heat'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
  },
  {
    id: 'recipe-2',
    title: 'Fluffy Japanese Pancakes',
    description: 'Learn the technique for incredibly fluffy soufflé-style pancakes',
    price: 2,
    hostName: 'Chef Yuki',
    hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rating: 4.7,
    purchases: 89,
    cookTime: 25,
    difficulty: 'Hard',
    category: 'Japanese',
    ingredients: [
      '2 large eggs',
      '1/4 cup milk',
      '1/3 cup flour',
      '2 tbsp sugar',
      '1/2 tsp baking powder',
      'Butter for cooking'
    ],
    steps: [
      'Separate egg whites and yolks',
      'Whip whites to soft peaks',
      'Mix yolks with milk and dry ingredients',
      'Fold in whipped whites carefully',
      'Cook on low heat with lid',
      'Serve immediately'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
  },
  {
    id: 'recipe-3',
    title: 'Thai Green Curry',
    description: 'Traditional green curry paste recipe and cooking techniques',
    price: 4,
    hostName: 'Chef Som',
    hostAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    rating: 4.8,
    purchases: 203,
    cookTime: 35,
    difficulty: 'Medium',
    category: 'Thai',
    ingredients: [
      'Green curry paste',
      '400ml coconut milk',
      '300g chicken',
      'Thai eggplant',
      'Thai basil',
      'Fish sauce'
    ],
    steps: [
      'Heat coconut cream in wok',
      'Fry curry paste until fragrant',
      'Add chicken and cook through',
      'Add remaining coconut milk',
      'Add vegetables and seasonings',
      'Garnish with basil'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400',
  },
];

export function RecipeMarketplace({ onNavigate }: RecipeMarketplaceProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRecipe, setSelectedRecipe] = useState<typeof mockRecipes[0] | null>(null);

  const categories = ['all', 'Italian', 'Japanese', 'Thai', 'French', 'Mexican', 'Indian'];

  const filteredRecipes = mockRecipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-semibold text-text mb-4">
          Recipe Marketplace
        </h1>
        <p className="text-lg text-text-muted mb-6 max-w-2xl mx-auto">
          Discover and purchase detailed recipes from your favorite cooking instructors
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search recipes..."
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-bg-secondary text-text-muted hover:text-text hover:bg-border'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="card card-hover overflow-hidden cursor-pointer"
               onClick={() => setSelectedRecipe(recipe)}>
            {/* Recipe Image */}
            <div className="relative h-48 -m-4 mb-4">
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-surface-glass backdrop-blur-sm px-2 py-1 rounded-md">
                <span className="text-sm font-medium text-text">${recipe.price}</span>
              </div>
              <div className="absolute top-3 right-3 bg-surface-glass backdrop-blur-sm px-2 py-1 rounded-md">
                <div className="flex items-center space-x-1 text-xs font-medium text-text">
                  <Star className="h-3 w-3 fill-current text-warning" />
                  <span>{recipe.rating}</span>
                </div>
              </div>
            </div>

            {/* Recipe Content */}
            <div className="space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-text line-clamp-2">{recipe.title}</h3>
                <p className="text-sm text-text-muted line-clamp-2">{recipe.description}</p>
              </div>

              {/* Host Info */}
              <div className="flex items-center space-x-3">
                <img
                  src={recipe.hostAvatar}
                  alt={recipe.hostName}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm text-text-muted">{recipe.hostName}</span>
                <span className="text-xs text-text-muted">•</span>
                <span className="text-xs text-text-muted">{recipe.category}</span>
              </div>

              {/* Recipe Meta */}
              <div className="flex items-center justify-between text-sm text-text-muted">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{recipe.cookTime}min</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{recipe.purchases} bought</span>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  recipe.difficulty === 'Easy' 
                    ? 'bg-accent/10 text-accent'
                    : recipe.difficulty === 'Medium'
                    ? 'bg-warning/10 text-warning'
                    : 'bg-error/10 text-error'
                }`}>
                  {recipe.difficulty}
                </span>
              </div>

              {/* Purchase Button */}
              <button className="w-full btn-primary flex items-center justify-center space-x-2">
                <DollarSign className="h-4 w-4" />
                <span>Buy Recipe</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal w-full max-w-md max-h-[90vh] overflow-y-auto">
            <RecipeCard
              recipe={selectedRecipe}
              onClose={() => setSelectedRecipe(null)}
              onPurchase={() => {
                console.log('Recipe purchased:', selectedRecipe.title);
                setSelectedRecipe(null);
              }}
            />
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <div className="text-text-muted mb-4">
            <Search className="h-12 w-12 mx-auto mb-3" />
            <p className="text-lg">No recipes found</p>
            <p className="text-sm">Try adjusting your search or filter criteria</p>
          </div>
        </div>
      )}
    </div>
  );
}