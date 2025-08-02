// Content Script pour Trust & Truth Verifier
console.log('🔍 Trust & Truth Verifier - Content Script chargé');

// Variables globales pour les scores
let trustScore = 0;
let truthScore = 0;

// Écouter les messages du background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'verifySite') {
    console.log('🚀 Lancement de la vérification pour:', request.url);
    performSiteVerification(request.url);
  }
});

// Fonction principale de vérification du site
async function performSiteVerification(url) {
  console.log('📊 === DÉBUT DE LA VÉRIFICATION ===');
  console.log('🌐 URL analysée:', url);
  
  try {
    // 1. Vérification Phishing
    console.log('🔒 Vérification Phishing en cours...');
    const phishingResult = await checkPhishing(url);
    console.log('✅ Résultat Phishing:', phishingResult);
    
    // 2. Calcul du score Trust (pour l'instant basé sur le phishing)
    trustScore = calculateTrustScore(phishingResult);
    console.log('🏆 Score Trust:', trustScore + '/100');
    
    // 3. Calcul du score Truth (pour l'instant placeholder)
    truthScore = calculateTruthScore();
    console.log('🎯 Score Truth:', truthScore + '/100');
    
    // 4. Affichage du rapport final
    displayFinalReport(url, phishingResult, trustScore, truthScore);
    
  } catch (error) {
    console.error('❌ Erreur lors de la vérification:', error);
  }
}

// Fonction pour vérifier le phishing
async function checkPhishing(url) {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage({
      action: 'phishingCheck',
      url: url
    }, (response) => {
      if (response && response.success) {
        resolve(response.result);
      } else {
        reject(new Error(response?.error || 'Erreur inconnue'));
      }
    });
  });
}

// Fonction pour calculer le score Trust
function calculateTrustScore(phishingResult) {
  let score = 100; // Score de base
  
  if (phishingResult.isPhishing) {
    // Pénalité basée sur la confiance de détection
    const penalty = Math.round(phishingResult.confidence * 80);
    score -= penalty;
    console.log(`🚨 Pénalité phishing: -${penalty} points (confiance: ${Math.round(phishingResult.confidence * 100)}%)`);
  }
  
  // Bonus pour les sources fiables
  if (phishingResult.source === 'PhishTank') {
    score += 5; // Bonus pour l'utilisation d'une base de données reconnue
    console.log('✅ Bonus source fiable: +5 points');
  }
  
  // Ajustement basé sur la confiance générale
  if (phishingResult.confidence > 0.8) {
    score -= 10; // Pénalité supplémentaire pour haute confiance
  } else if (phishingResult.confidence > 0.6) {
    score -= 5;
  }
  
  const finalScore = Math.max(0, Math.min(100, score));
  console.log(`📊 Score Trust calculé: ${finalScore}/100`);
  
  return finalScore;
}

// Fonction pour calculer le score Truth (placeholder pour l'instant)
function calculateTruthScore() {
  // Pour l'instant, retourne un score de base
  // Sera implémenté avec l'IA de vérification de vérité
  return 75; // Score temporaire
}

// Fonction pour afficher le rapport final
function displayFinalReport(url, phishingResult, trustScore, truthScore) {
  console.log('\n📋 === RAPPORT FINAL ===');
  console.log('🌐 Site:', url);
  console.log('🔒 Phishing détecté:', phishingResult.isPhishing ? '❌ OUI' : '✅ NON');
  console.log('📊 Confiance:', Math.round(phishingResult.confidence * 100) + '%');
  console.log('🔍 Source:', phishingResult.source);
  console.log('📝 Détails:', phishingResult.details);
  
  // Afficher des informations supplémentaires selon la source
  if (phishingResult.source === 'Advanced Pattern Analysis') {
    console.log('🔍 Analyse détaillée des patterns effectuée');
  } else if (phishingResult.source === 'PhishTank') {
    console.log('✅ Vérification via base de données PhishTank');
  }
  
  console.log('\n🏆 === SCORES ===');
  console.log('🤝 Score Trust:', trustScore + '/100');
  console.log('🎯 Score Truth:', truthScore + '/100');
  
  // Évaluation globale
  const globalScore = Math.round((trustScore + truthScore) / 2);
  console.log('🌟 Score Global:', globalScore + '/100');
  
  // Recommandation détaillée
  let recommendation = '';
  let recommendationDetails = '';
  
  if (globalScore >= 80) {
    recommendation = '✅ Site fiable - Navigation sécurisée';
    recommendationDetails = 'Ce site semble fiable selon nos analyses.';
  } else if (globalScore >= 60) {
    recommendation = '⚠️ Site modérément fiable - Prudence recommandée';
    recommendationDetails = 'Ce site présente quelques signes suspects. Soyez prudent.';
  } else if (globalScore >= 40) {
    recommendation = '🚨 Site peu fiable - Navigation déconseillée';
    recommendationDetails = 'Ce site présente plusieurs signes suspects. Évitez de saisir des informations sensibles.';
  } else {
    recommendation = '❌ Site dangereux - Navigation fortement déconseillée';
    recommendationDetails = 'Ce site présente de nombreux signes de phishing. Ne saisissez AUCUNE information personnelle.';
  }
  
  console.log('💡 Recommandation:', recommendation);
  console.log('📝 Détails:', recommendationDetails);
  
  // Afficher des conseils de sécurité
  if (phishingResult.isPhishing) {
    console.log('\n🛡️ CONSEILS DE SÉCURITÉ:');
    console.log('• Ne saisissez jamais vos identifiants sur ce site');
    console.log('• Vérifiez l\'URL dans la barre d\'adresse');
    console.log('• Utilisez un gestionnaire de mots de passe');
    console.log('• Activez l\'authentification à deux facteurs');
  }
  
  console.log('📋 === FIN DU RAPPORT ===\n');
  
  // Stocker les résultats pour utilisation future
  chrome.storage.local.set({
    lastVerification: {
      url: url,
      timestamp: Date.now(),
      trustScore: trustScore,
      truthScore: truthScore,
      globalScore: globalScore,
      phishingResult: phishingResult,
      recommendation: recommendation,
      recommendationDetails: recommendationDetails
    }
  });
}

// Fonction utilitaire pour extraire le domaine
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch (error) {
    return url;
  }
}

// Vérification automatique au chargement de la page
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 Page chargée, vérification automatique...');
    performSiteVerification(window.location.href);
  });
} else {
  console.log('📄 Page déjà chargée, vérification automatique...');
  performSiteVerification(window.location.href);
} 