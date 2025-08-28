import React, { useState } from 'react';
import { User, Mail, Phone, Globe, BookOpen, CreditCard, CheckCircle, X } from 'lucide-react';

interface FormData {
  nom: string;
  prenom: string;
  age: string;
  whatsapp: string;
  email: string;
  pays: string;
  formation: string;
}

const formations = {
  'web': { label: 'Développement web', prix: 45000 },
  'mobile': { label: 'Développement mobile', prix: 70000 },
  'logiciel': { label: 'Développement logiciel', prix: 85000 },
  'cybersecurite': { label: 'Cybersécurité', prix: 90000 },
  'tout': { label: 'Tout apprendre', prix: 204000 }
};

function App() {
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    prenom: '',
    age: '',
    whatsapp: '',
    email: '',
    pays: '',
    formation: ''
  });
  
  const [showTerms, setShowTerms] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('https://formspree.io/f/mpzgqwpy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          formation: formations[formData.formation as keyof typeof formations]?.label || '',
          prix: formations[formData.formation as keyof typeof formations]?.prix || 0
        }),
      });
      
      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getPrix = () => {
    if (!formData.formation) return null;
    return formations[formData.formation as keyof typeof formations]?.prix;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-6 text-white">
            <h1 className="text-3xl font-bold text-center">Formation Ralph Développeur</h1>
            <p className="text-center mt-2 text-blue-100">
              Apprenez HTML, CSS, JS, Python, C++, Flutter et Java
            </p>
          </div>

          <div className="p-8">
            {isSubmitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-green-600 mb-2">Inscription réussie !</h2>
                <p className="text-gray-600">
                  Vos données ont bien été envoyées. Nous vous recontacterons bientôt.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Informations personnelles */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Votre nom"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Prénom *
                    </label>
                    <input
                      type="text"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Âge *
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      required
                      min="16"
                      max="100"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Votre âge"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Numéro WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="+33 6 12 34 56 78"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Globe className="w-4 h-4 inline mr-2" />
                    Pays *
                  </label>
                  <input
                    type="text"
                    name="pays"
                    value={formData.pays}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Votre pays"
                  />
                </div>

                {/* Formation */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <BookOpen className="w-4 h-4 inline mr-2" />
                    Formation souhaitée *
                  </label>
                  <select
                    name="formation"
                    value={formData.formation}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="">Choisissez votre formation</option>
                    {Object.entries(formations).map(([key, formation]) => (
                      <option key={key} value={key}>
                        {formation.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Affichage du prix */}
                {getPrix() && (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-green-600 mr-3" />
                      <div className="text-center">
                        <p className="text-sm text-green-700 font-medium">Prix de la formation</p>
                        <p className="text-3xl font-bold text-green-800">
                          {getPrix()?.toLocaleString()} FCFA
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Termes et conditions */}
                <div className="border-t pt-6">
                  <button
                    type="button"
                    onClick={() => setShowTerms(!showTerms)}
                    className="text-blue-600 hover:text-blue-800 underline font-medium transition-colors"
                  >
                    Termes et conditions
                  </button>
                </div>

                {showTerms && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-4">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-blue-800">Avantages de la formation</h3>
                      <button
                        type="button"
                        onClick={() => setShowTerms(false)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <ul className="space-y-2 text-blue-700">
                      <li>✓ Formation complète et pratique avec projets réels</li>
                      <li>✓ Accès à vie aux ressources de formation</li>
                      <li>✓ Certificat de fin de formation reconnu</li>
                      <li>✓ Support technique 7j/7</li>
                      <li>✓ Accès à une communauté de développeurs</li>
                      <li>✓ Aide à la recherche d'emploi</li>
                      <li>✓ Mises à jour gratuites du contenu</li>
                      <li>✓ Sessions de mentorat personnalisées</li>
                      <li className="text-red">Pour débuter cette formation, un pourcentage devra être verser pour commencer, ce dernier vous sera divulguer par Ralph avant la formation contactez moi au +237 695157812 via watshapp ou  +237 677968494</li>
                    </ul>
                  </div>
                )}

                {/* Bouton de soumission */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Envoi en cours...
                    </span>
                  ) : (
                    'S\'inscrire à la formation'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600">
          <p>© 2025 Formation Ralph Développeur - Tous droits réservés</p>
        </div>
      </div>
    </div>
  );
}

export default App;