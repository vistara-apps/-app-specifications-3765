import React, { useState } from 'react';
import { X, Clock, Users, DollarSign, ShoppingCart } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface Recipe {
  id: string;
  title: string;
  description: string;
  price: number;
  ingredients: string[];
  steps: string[];
  imageUrl: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  onClose: () => void;
  onPurchase: () => void;
}

export function RecipeCard({ recipe, onClose, onPurchase }: RecipeCardProps) {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePurchase = async () => {
    setIsPurchasing(true);
    try {
      await createSession();
      setIsPurchased(true);
      onPurchase();
    } catch (error) {
      console.error('Recipe purchase failed:', error);
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <div className="bg-surface rounded-lg overflow-hidden">
      {/* Header */}
      <div className="relative">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-surface-glass backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
        >
          <X className="h-5 w-5 text-text" />
        </button>
        <div className="absolute top-3 left-3 bg-surface-glass backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-medium text-text">${recipe.price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-text mb-2">{recipe.title}</h3>
        <p className="text-text-muted mb-4">{recipe.description}</p>

        {/* Recipe Details */}
        {isPurchased ? (
          <div className="space-y-4">
            {/* Ingredients */}
            <div>
              <h4 className="font-semibold text-text mb-2">Ingredients</h4>
              <ul className="space-y-1">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="text-sm text-text-muted flex items-center">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div>
              <h4 className="font-semibold text-text mb-2">Instructions</h4>
              <ol className="space-y-2">
                {recipe.steps.map((step, index) => (
                  <li key={index} className="text-sm text-text-muted flex">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-medium mr-3 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="flex-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <ShoppingCart className="h-12 w-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted mb-4">
              Purchase this recipe to access the complete ingredient list and step-by-step instructions.
            </p>
            <button
              onClick={handlePurchase}
              disabled={isPurchasing}
              className="btn-primary flex items-center justify-center space-x-2 w-full"
            >
              <DollarSign className="h-4 w-4" />
              <span>{isPurchasing ? 'Processing...' : `Buy Recipe for $${recipe.price}`}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}