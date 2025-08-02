// Service Worker pour l'extension Trust & Truth Verifier
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension Trust & Truth Verifier installée');
});

// Écouter les changements d'onglets pour déclencher la vérification
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // Vérifier que c'est une URL valide (http ou https)
    if (tab.url.startsWith('http://') || tab.url.startsWith('https://')) {
      console.log('Nouvelle page détectée:', tab.url);
      
      // Envoyer un message au content script pour lancer la vérification
      chrome.tabs.sendMessage(tabId, {
        action: 'verifySite',
        url: tab.url
      }).catch(err => {
        // Ignorer les erreurs si le content script n'est pas encore chargé
        console.log('Content script pas encore prêt pour:', tab.url);
      });
    }
  }
});

// Écouter les messages du content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'phishingCheck') {
    checkPhishing(request.url)
      .then(result => {
        sendResponse({ success: true, result });
      })
      .catch(error => {
        console.error('Erreur lors de la vérification phishing:', error);
        sendResponse({ success: false, error: error.message });
      });
    return true; // Indique que la réponse sera asynchrone
  }
});

// Fonction pour vérifier le phishing via plusieurs méthodes
async function checkPhishing(url) {
  console.log('🔍 Début de la vérification phishing pour:', url);
  
  // Essayer d'abord l'API PhishTank
  try {
    const phishTankResult = await checkPhishTank(url);
    if (phishTankResult) {
      return phishTankResult;
    }
  } catch (error) {
    console.log('⚠️ PhishTank échoué, passage au fallback:', error.message);
  }
  
  // Essayer l'API Google Safe Browsing (simulation)
  try {
    const safeBrowsingResult = await checkSafeBrowsing(url);
    if (safeBrowsingResult) {
      return safeBrowsingResult;
    }
  } catch (error) {
    console.log('⚠️ Safe Browsing échoué, passage au fallback:', error.message);
  }
  
  // Fallback: analyse avancée basée sur des patterns
  return performAdvancedPatternAnalysis(url);
}

// Fonction pour vérifier via PhishTank
async function checkPhishTank(url) {
  try {
    const phishTankUrl = `https://checkurl.phishtank.com/checkurl/`;
    
    const response = await fetch(phishTankUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1'
      },
      body: `url=${encodeURIComponent(url)}`
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const data = await response.text();
    
    // Analyser la réponse de PhishTank
    const isPhishing = data.includes('phish') || data.includes('suspicious') || data.includes('malicious');
    
    return {
      isPhishing: isPhishing,
      confidence: isPhishing ? 0.85 : 0.15,
      source: 'PhishTank',
      details: isPhishing ? 'Site signalé comme phishing' : 'Site non signalé'
    };
    
  } catch (error) {
    throw new Error(`PhishTank: ${error.message}`);
  }
}

// Fonction pour vérifier via Google Safe Browsing (simulation)
async function checkSafeBrowsing(url) {
  try {
    // Simulation de Google Safe Browsing (car nécessite une API key)
    const domain = extractDomain(url);
    
    // Liste de domaines suspects connus (exemple)
    const knownSuspiciousDomains = [
      'paypal-secure.com',
      'facebook-secure.com',
      'google-secure.com',
      'amazon-secure.com',
      'bank-secure.com',
      'login-secure.com',
      'secure-login.com',
      'account-verify.com',
      'security-update.com'
    ];
    
    const isKnownSuspicious = knownSuspiciousDomains.some(suspicious => 
      domain.includes(suspicious.replace('.com', ''))
    );
    
    if (isKnownSuspicious) {
      return {
        isPhishing: true,
        confidence: 0.9,
        source: 'Safe Browsing (Simulation)',
        details: 'Domaine suspect connu'
      };
    }
    
    return null; // Pas de résultat, passer au fallback
    
  } catch (error) {
    throw new Error(`Safe Browsing: ${error.message}`);
  }
}

// Fonction d'analyse avancée basée sur des patterns
function performAdvancedPatternAnalysis(url) {
  console.log('🔍 Analyse avancée des patterns pour:', url);
  
  const urlLower = url.toLowerCase();
  const domain = extractDomain(url);
  
  // Patterns suspects avancés (plus sensibles pour les URLs locales)
  const suspiciousPatterns = [
    // Patterns de phishing classiques
    'paypal-secure', 'facebook-secure', 'google-secure', 'amazon-secure',
    'bank-secure', 'login-secure', 'secure-login', 'account-verify',
    'security-update', 'verify-account', 'confirm-login', 'secure-access',
    
    // Patterns de domaines suspects
    'paypal', 'facebook', 'google', 'amazon', 'ebay', 'apple', 'microsoft',
    'netflix', 'spotify', 'instagram', 'twitter', 'linkedin', 'whatsapp',
    
    // Patterns de sécurité suspects
    'secure', 'security', 'verify', 'confirm', 'update', 'login', 'signin',
    'account', 'banking', 'payment', 'credit', 'debit', 'card', 'password'
  ];
  
  // Patterns spécifiques pour les URLs locales (plus sensibles)
  const localSuspiciousPatterns = [
    'paypal', 'facebook', 'google', 'amazon', 'ebay', 'apple', 'microsoft',
    'netflix', 'spotify', 'instagram', 'twitter', 'linkedin', 'whatsapp',
    'secure', 'security', 'verify', 'confirm', 'update', 'login', 'signin',
    'account', 'banking', 'payment', 'credit', 'debit', 'card', 'password'
  ];
  
  // Patterns de confiance
  const trustedPatterns = [
    'https://', 'ssl', 'certificate', 'verified', 'official', 'legitimate'
  ];
  
  // Calcul du score de suspicion
  let suspicionScore = 0;
  let trustScore = 0;
  
  // Vérifier si c'est une URL locale
  const isLocalUrl = url.includes('localhost') || url.includes('127.0.0.1');
  
  // Vérifier les patterns suspects (plus sensibles pour les URLs locales)
  if (isLocalUrl) {
    // Pour les URLs locales, être plus strict
    localSuspiciousPatterns.forEach(pattern => {
      if (urlLower.includes(pattern)) {
        suspicionScore += 2; // Double pénalité pour les URLs locales
        console.log(`🚨 Pattern suspect détecté dans URL locale: ${pattern}`);
      }
    });
  } else {
    // Pour les URLs externes, vérification normale
    suspiciousPatterns.forEach(pattern => {
      if (urlLower.includes(pattern)) {
        suspicionScore += 1;
      }
    });
  }
  
  // Vérifier les patterns de confiance
  trustedPatterns.forEach(pattern => {
    if (urlLower.includes(pattern)) {
      trustScore += 1;
    }
  });
  
  // Analyser la structure du domaine
  const domainParts = domain.split('.');
  const hasSubdomain = domainParts.length > 2;
  const hasSuspiciousSubdomain = domainParts.some(part => 
    suspiciousPatterns.some(pattern => part.includes(pattern))
  );
  
  // Bonus de suspicion pour les sous-domaines suspects
  if (hasSubdomain && hasSuspiciousSubdomain) {
    suspicionScore += 2;
  }
  
  // Vérifier la longueur du domaine (domaines très longs sont suspects)
  if (domain.length > 50) {
    suspicionScore += 1;
  }
  
  // Vérifier les caractères suspects
  const suspiciousChars = ['-', '_', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const charCount = suspiciousChars.reduce((count, char) => 
    count + (domain.match(new RegExp(char, 'g')) || []).length, 0
  );
  
  if (charCount > domain.length * 0.3) {
    suspicionScore += 1;
  }
  
  // Calculer la confiance finale
  const finalSuspicionScore = Math.min(10, suspicionScore);
  const finalTrustScore = Math.min(5, trustScore);
  
  // Seuil plus bas pour les URLs locales
  const phishingThreshold = isLocalUrl ? 2 : 3;
  const isPhishing = finalSuspicionScore > phishingThreshold && finalTrustScore < 2;
  const confidence = Math.min(0.8, (finalSuspicionScore / 10) * 0.8);
  
  console.log(`🔍 Analyse locale: ${isLocalUrl ? 'OUI' : 'NON'}`);
  console.log(`📊 Score de suspicion: ${finalSuspicionScore}/10`);
  console.log(`📊 Seuil de détection: ${phishingThreshold}`);
  
  return {
    isPhishing: isPhishing,
    confidence: confidence,
    source: 'Advanced Pattern Analysis',
    details: `Score de suspicion: ${finalSuspicionScore}/10, Score de confiance: ${finalTrustScore}/5, Patterns détectés: ${suspicionScore}`
  };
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