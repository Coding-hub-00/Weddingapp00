import React from 'react';

const Nutrition = () => {
  const goodFoods = [
    {
      name: 'Dairy Products',
      description: 'Rich in calcium and phosphorus, essential for strong teeth and bones.',
      examples: ['Milk', 'Cheese', 'Yogurt'],
      icon: 'fas fa-cheese',
      color: 'success'
    },
    {
      name: 'Leafy Greens',
      description: 'High in vitamins and minerals, promote gum health and fight bacteria.',
      examples: ['Spinach', 'Kale', 'Lettuce'],
      icon: 'fas fa-leaf',
      color: 'success'
    },
    {
      name: 'Crunchy Fruits & Vegetables',
      description: 'Natural teeth cleaners that stimulate saliva production.',
      examples: ['Apples', 'Carrots', 'Celery'],
      icon: 'fas fa-apple-alt',
      color: 'success'
    },
    {
      name: 'Nuts and Seeds',
      description: 'Provide healthy fats and proteins that support oral health.',
      examples: ['Almonds', 'Walnuts', 'Sesame seeds'],
      icon: 'fas fa-seedling',
      color: 'success'
    }
  ];

  const badFoods = [
    {
      name: 'Sugary Snacks',
      description: 'Feed harmful bacteria in your mouth, leading to tooth decay.',
      examples: ['Candy', 'Cookies', 'Cake'],
      icon: 'fas fa-candy-cane',
      color: 'danger'
    },
    {
      name: 'Acidic Drinks',
      description: 'Erode tooth enamel and increase risk of cavities.',
      examples: ['Soda', 'Sports drinks', 'Citrus juices'],
      icon: 'fas fa-wine-bottle',
      color: 'danger'
    },
    {
      name: 'Sticky Foods',
      description: 'Cling to teeth and are difficult to remove, promoting bacteria growth.',
      examples: ['Dried fruits', 'Caramel', 'Gummy candy'],
      icon: 'fas fa-hand-paper',
      color: 'danger'
    },
    {
      name: 'Starchy Foods',
      description: 'Break down into sugars that can contribute to tooth decay.',
      examples: ['Chips', 'Crackers', 'White bread'],
      icon: 'fas fa-bread-slice',
      color: 'danger'
    }
  ];

  const nutritionTips = [
    {
      title: 'Drink Plenty of Water',
      description: 'Water helps wash away food particles and bacteria, and keeps your mouth hydrated.',
      icon: 'fas fa-tint'
    },
    {
      title: 'Limit Snacking',
      description: 'Frequent snacking exposes teeth to acid attacks. Try to eat meals at regular times.',
      icon: 'fas fa-clock'
    },
    {
      title: 'Choose Sugar-Free Options',
      description: 'When possible, opt for sugar-free gum, drinks, and snacks to protect your teeth.',
      icon: 'fas fa-ban'
    },
    {
      title: 'Rinse After Eating',
      description: 'Rinse your mouth with water after consuming sugary or acidic foods and drinks.',
      icon: 'fas fa-water'
    }
  ];

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-12">
          <div className="text-center mb-5">
            <h1>
              <i className="fas fa-apple-alt me-2"></i>
              Nutrition for Oral Health
            </h1>
            <p className="lead">
              Learn how your diet affects your dental health and discover foods that promote strong teeth and healthy gums
            </p>
          </div>
        </div>
      </div>

      {/* Good Foods Section */}
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="text-success mb-4">
            <i className="fas fa-thumbs-up me-2"></i>
            Foods That Promote Oral Health
          </h2>
          <div className="row g-4">
            {goodFoods.map((food, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="card h-100 border-success">
                  <div className="card-body text-center">
                    <i className={`${food.icon} fa-3x text-success mb-3`}></i>
                    <h5 className="card-title">{food.name}</h5>
                    <p className="card-text">{food.description}</p>
                    <div className="mt-auto">
                      <h6 className="text-success">Examples:</h6>
                      <ul className="list-unstyled">
                        {food.examples.map((example, idx) => (
                          <li key={idx} className="small">• {example}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bad Foods Section */}
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="text-danger mb-4">
            <i className="fas fa-thumbs-down me-2"></i>
            Foods to Limit or Avoid
          </h2>
          <div className="row g-4">
            {badFoods.map((food, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="card h-100 border-danger">
                  <div className="card-body text-center">
                    <i className={`${food.icon} fa-3x text-danger mb-3`}></i>
                    <h5 className="card-title">{food.name}</h5>
                    <p className="card-text">{food.description}</p>
                    <div className="mt-auto">
                      <h6 className="text-danger">Examples:</h6>
                      <ul className="list-unstyled">
                        {food.examples.map((example, idx) => (
                          <li key={idx} className="small">• {example}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nutrition Tips */}
      <div className="row mb-5">
        <div className="col-12">
          <h2 className="text-primary mb-4">
            <i className="fas fa-lightbulb me-2"></i>
            Nutrition Tips for Better Oral Health
          </h2>
          <div className="row g-4">
            {nutritionTips.map((tip, index) => (
              <div key={index} className="col-md-6">
                <div className="card h-100">
                  <div className="card-body">
                    <div className="d-flex align-items-start">
                      <i className={`${tip.icon} fa-2x text-primary me-3`}></i>
                      <div>
                        <h5 className="card-title">{tip.title}</h5>
                        <p className="card-text">{tip.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sample Meal Plan */}
      <div className="row">
        <div className="col-12">
          <div className="card bg-light">
            <div className="card-body">
              <h3 className="card-title text-center mb-4">
                <i className="fas fa-utensils me-2"></i>
                Sample Tooth-Friendly Daily Meal Plan
              </h3>
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="text-center">
                    <h5 className="text-warning">
                      <i className="fas fa-sun me-2"></i>
                      Breakfast
                    </h5>
                    <ul className="list-unstyled">
                      <li>• Whole grain cereal with milk</li>
                      <li>• Fresh berries</li>
                      <li>• Green tea or water</li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-center">
                    <h5 className="text-info">
                      <i className="fas fa-cloud-sun me-2"></i>
                      Lunch
                    </h5>
                    <ul className="list-unstyled">
                      <li>• Grilled chicken salad</li>
                      <li>• Cheese and whole grain crackers</li>
                      <li>• Water with lemon</li>
                    </ul>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="text-center">
                    <h5 className="text-dark">
                      <i className="fas fa-moon me-2"></i>
                      Dinner
                    </h5>
                    <ul className="list-unstyled">
                      <li>• Baked salmon</li>
                      <li>• Steamed broccoli</li>
                      <li>• Brown rice</li>
                      <li>• Water</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="text-center mt-4">
                <p className="text-muted">
                  <strong>Snacks:</strong> Raw vegetables, nuts, cheese, or sugar-free gum
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;