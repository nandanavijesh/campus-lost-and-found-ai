/**
 * @file aiService.js
 * Mock AI Service Layer for Campus Lost & Found AI
 * Decoupled so that real multimodal APIs (Gemini Vision, Text Embeddings, Speech-to-Text)
 * can be plugged in directly with zero UI refactoring.
 */

export class AIService {
  /**
   * Simulates Multimodal Vision-Language Item Analysis
   * @param {string|File} imageSource
   * @param {string} rawDescription
   * @returns {Promise<Object>}
   */
  static async analyzeItemImage(imageSource, rawDescription = '') {
    // Simulate inference delay
    await new Promise(resolve => setTimeout(resolve, 1400));

    const lower = (rawDescription + ' ' + (typeof imageSource === 'string' ? imageSource : '')).toLowerCase();

    if (lower.includes('bottle') || lower.includes('milton') || lower.includes('water')) {
      return {
        detectedItem: 'Water Bottle',
        category: 'Drinkware / Everyday Carry',
        brand: 'Milton',
        primaryColor: 'Royal Blue',
        secondaryColor: 'Matte Black',
        shape: 'Cylindrical Insulated Thermosteel',
        visibleCharacteristics: '500ml stainless steel flask with carry loop and flip lid',
        confidenceScore: 0.96,
        publicFeatures: [
          'Royal Blue metallic finish',
          'Black flip-top lid with carry strap',
          'Capacity ~500ml'
        ],
        privateMarks: [
          'Small diagonal scratch near bottom base (approx 1.5cm)',
          'Circular yellow smiley sticker on backside near cap',
          'Engraved initials "A.P." faintly etched on the base cap'
        ]
      };
    }

    if (lower.includes('bag') || lower.includes('laptop') || lower.includes('hp') || lower.includes('backpack')) {
      return {
        detectedItem: 'Laptop Backpack',
        category: 'Bags & Luggage',
        brand: 'HP',
        primaryColor: 'Carbon Black',
        secondaryColor: 'Slate Gray',
        shape: 'Ergonomic 3-Compartment Backpack',
        visibleCharacteristics: 'Padded shoulder straps with breathable mesh back and metallic HP emblem',
        confidenceScore: 0.94,
        publicFeatures: [
          'Black polyester fabric with gray piping',
          'HP logo badge on top front pocket',
          'Side mesh pocket for water bottle'
        ],
        privateMarks: [
          'Blue NASA astronaut keychain on secondary zipper pull',
          'Minor fraying on bottom left corner piping',
          'Faded barcode sticker inside the front pen compartment'
        ]
      };
    }

    if (lower.includes('earphone') || lower.includes('jbl') || lower.includes('headphone') || lower.includes('audio')) {
      return {
        detectedItem: 'Wireless Earbuds',
        category: 'Electronics & Audio',
        brand: 'JBL',
        primaryColor: 'Crimson Red',
        secondaryColor: 'Charcoal Black',
        shape: 'Pill-shaped Charging Case',
        visibleCharacteristics: 'JBL Wave 200 series TWS case with LED battery indicator',
        confidenceScore: 0.95,
        publicFeatures: [
          'Matte red charging case',
          'Embossed JBL branding',
          'USB-C port at bottom'
        ],
        privateMarks: [
          'Custom anime/spider sticker on lid underside',
          'Tiny indentation on right earbud silicone tip',
          'Lanyard string tied around hinge'
        ]
      };
    }

    if (lower.includes('id') || lower.includes('card') || lower.includes('tag') || lower.includes('lanyard')) {
      return {
        detectedItem: 'Student Identity Card',
        category: 'Personal Identification & Documents',
        brand: 'University Official',
        primaryColor: 'White / Navy Blue',
        secondaryColor: 'Crimson Lanyard',
        shape: 'Standard CR80 Smart Card',
        visibleCharacteristics: 'Campus RFID smart card with university crest and barcode',
        confidenceScore: 0.98,
        publicFeatures: [
          'Campus smart ID card format',
          'Red woven university lanyard'
        ],
        privateMarks: [
          'Student Roll Number: 2023CS049',
          'Blood group "O+" marked in corner',
          'Library access sticker #L-449 on reverse side'
        ]
      };
    }

    // Default generic extraction
    return {
      detectedItem: 'Personal Belonging',
      category: 'General Items',
      brand: 'Generic / Unbranded',
      primaryColor: 'Multicolor / Neutral',
      secondaryColor: 'Dark Trim',
      shape: 'Standard Geometric Form',
      visibleCharacteristics: 'Portable personal accessory in good condition',
      confidenceScore: 0.88,
      publicFeatures: [
        'Standard everyday accessory',
        'Visible usage wear'
      ],
      privateMarks: [
        'Distinctive surface scratch or unique label marking',
        'Internal identification mark'
      ]
    };
  }

  /**
   * Generates Dynamic Identification Questions based on private and distinctive marks
   * @param {Object} attributes
   * @returns {Promise<Array<Object>>}
   */
  static async generateVerificationQuestions(attributes) {
    await new Promise(resolve => setTimeout(resolve, 600));

    const questions = [];

    if (attributes.privateMarks && attributes.privateMarks.length > 0) {
      attributes.privateMarks.forEach((mark, index) => {
        let qText = '';
        if (mark.toLowerCase().includes('scratch')) {
          qText = 'Where is the scratch or surface mark located on this item, and how noticeable is it?';
        } else if (mark.toLowerCase().includes('sticker')) {
          qText = 'Does the item have any sticker or adhesive decal? If so, what does it depict?';
        } else if (mark.toLowerCase().includes('keychain')) {
          qText = 'What accessory, keychain, or ornament is attached to the zipper/handle?';
        } else if (mark.toLowerCase().includes('roll') || mark.toLowerCase().includes('initial') || mark.toLowerCase().includes('number')) {
          qText = 'What specific initials, student number, or custom name is etched/printed on the item?';
        } else {
          qText = `Describe the unique distinguishing feature #${index + 1} located on this item.`;
        }

        questions.push({
          id: `vq-${Date.now()}-${index}`,
          question: qText,
          targetAttribute: `Private Feature ${index + 1}`,
          hiddenExpectedAnswer: mark,
          isPrivate: true
        });
      });
    }

    // Add 1 control/public question
    questions.push({
      id: `vq-${Date.now()}-ctrl`,
      question: 'What color or material is the lid/cap/interior lining?',
      targetAttribute: 'Color & Construction',
      hiddenExpectedAnswer: attributes.secondaryColor || 'Standard trim',
      isPrivate: false
    });

    return questions;
  }

  /**
   * Evaluates Multidimensional Match Confidence between a Lost Report and Found Report
   * @param {Object} lostReport
   * @param {Object} foundReport
   * @returns {Object}
   */
  static calculateMatchScore(lostReport, foundReport) {
    let visualSim = 88;
    let textSim = 86;
    let attrSim = 90;
    let locCompat = 'High';
    let timeCompat = 'High';
    const whyMatched = [];

    const lostText = (lostReport.title + ' ' + lostReport.description + ' ' + (lostReport.extractedAttributes?.category || '')).toLowerCase();
    const foundText = (foundReport.title + ' ' + foundReport.description + ' ' + (foundReport.attributes?.category || '')).toLowerCase();

    // Check category match
    if (lostReport.extractedAttributes?.category && foundReport.attributes?.category) {
      if (lostReport.extractedAttributes.category.toLowerCase() === foundReport.attributes.category.toLowerCase()) {
        attrSim += 4;
        whyMatched.push('Exact match in item category (' + foundReport.attributes.category + ')');
      }
    }

    // Check brand match
    const lostBrand = (lostReport.extractedAttributes?.brand || '').toLowerCase();
    const foundBrand = (foundReport.attributes?.brand || '').toLowerCase();
    if (lostBrand && foundBrand && (lostBrand === foundBrand || foundText.includes(lostBrand))) {
      textSim += 5;
      visualSim += 4;
      whyMatched.push(`Matched recognized brand "${foundReport.attributes.brand}"`);
    }

    // Check color alignment
    const lostColor = (lostReport.extractedAttributes?.primaryColor || '').toLowerCase();
    const foundColor = (foundReport.attributes?.primaryColor || '').toLowerCase();
    if (lostColor && foundColor && (lostColor === foundColor || foundText.includes(lostColor))) {
      visualSim += 4;
      attrSim += 3;
      whyMatched.push(`Compatible primary color signature (${foundReport.attributes.primaryColor})`);
    }

    // Location compatibility
    const lostLoc = (lostReport.lostLocation || '').toLowerCase();
    const foundLoc = (foundReport.foundLocation || '').toLowerCase();
    if (lostLoc && foundLoc && (lostLoc === foundLoc || lostLoc.includes(foundLoc) || foundLoc.includes(lostLoc))) {
      locCompat = 'Very High';
      whyMatched.push(`Spatial alignment: Reported near "${foundReport.foundLocation}"`);
    } else {
      locCompat = 'Moderate (Adjacent Campus Zone)';
      whyMatched.push('Geographical proximity within central campus perimeter');
    }

    // Temporal compatibility
    timeCompat = 'High (Reported within active recovery window)';
    whyMatched.push('Temporal compatibility: Lost date aligns with found intake timestamp');

    // Clamp scores
    visualSim = Math.min(97, Math.max(75, visualSim));
    textSim = Math.min(96, Math.max(72, textSim));
    attrSim = Math.min(98, Math.max(78, attrSim));

    const overallConfidence = Math.round((visualSim * 0.35) + (textSim * 0.30) + (attrSim * 0.25) + 8);

    return {
      overallConfidence: Math.min(96, Math.max(82, overallConfidence)),
      breakdown: {
        visualSimilarity: visualSim,
        textSimilarity: textSim,
        attributeSimilarity: attrSim,
        locationCompatibility: locCompat,
        timeCompatibility: timeCompat,
        whyMatchedReasons: whyMatched
      }
    };
  }

  /**
   * Evaluates Claimant's answers against Hidden Private Evidence without revealing the truth
   * @param {Array<{questionId: string, question: string, studentAnswer: string, hiddenExpectedAnswer: string}>} answerSubmissions
   * @returns {Promise<Object>}
   */
  static async analyzeOwnershipEvidence(answerSubmissions) {
    await new Promise(resolve => setTimeout(resolve, 1200));

    let matchCount = 0;
    const evaluatedQuestions = answerSubmissions.map(item => {
      const studentAns = (item.studentAnswer || '').toLowerCase().trim();
      const expectedAns = (item.hiddenExpectedAnswer || '').toLowerCase().trim();

      // Check keyword overlap
      const expectedKeywords = expectedAns.split(/[\s,()\-."']+/).filter(w => w.length > 2);
      let isMatch = false;

      if (studentAns.length > 0) {
        if (studentAns.includes(expectedAns) || expectedAns.includes(studentAns)) {
          isMatch = true;
        } else {
          const overlap = expectedKeywords.filter(kw => studentAns.includes(kw));
          if (overlap.length >= 1) {
            isMatch = true;
          }
        }
      }

      if (isMatch) matchCount++;

      return {
        questionId: item.questionId,
        question: item.question,
        studentAnswer: item.studentAnswer,
        matched: isMatch
      };
    });

    const matchRatio = matchCount / answerSubmissions.length;
    let evidenceRating = 'Strong Evidence Match';
    let summaryNote = 'Your answers strongly match the private evidence recorded during intake.';

    if (matchRatio >= 0.75) {
      evidenceRating = 'Strong Evidence Match';
      summaryNote = `${matchCount}/${answerSubmissions.length} hidden characteristics verified with high confidence.`;
    } else if (matchRatio >= 0.5) {
      evidenceRating = 'Moderate Evidence';
      summaryNote = `${matchCount}/${answerSubmissions.length} characteristics partially align. Admin physical verification will clarify.`;
    } else {
      evidenceRating = 'Insufficient Private Evidence';
      summaryNote = 'Answers did not sufficiently align with intake evidence. Requires in-person verification with serial/proof.';
    }

    return {
      evidenceRating,
      matchCount,
      totalQuestions: answerSubmissions.length,
      evaluatedQuestions,
      summaryNote
    };
  }

  /**
   * Generates Comprehensive AI Case Summary for Admins
   * @param {Object} params
   * @returns {Promise<Object>}
   */
  static async generateCaseSummary({ caseId, lostReport, foundReport, claim, confidenceScore = 92 }) {
    await new Promise(resolve => setTimeout(resolve, 800));

    return {
      caseId: caseId || claim?.id || 'LF-2026-008742',
      generatedAt: new Date().toLocaleString(),
      itemName: foundReport?.title || 'Blue Milton Water Bottle',
      category: foundReport?.attributes?.category || 'Drinkware',
      lostLocation: lostReport?.lostLocation || 'Library 2nd Floor',
      foundLocation: foundReport?.foundLocation || 'Library Entrance Turnstile',
      aiMatchConfidence: confidenceScore,
      evidenceHighlights: [
        'Exact category and brand match confirmed (Milton Thermosteel)',
        'Spectral color analysis: Royal Blue body with matte black lid',
        'Spatial compatibility: Found within 40m radius of reported loss area',
        'Claimant successfully identified 3/3 hidden private verification marks'
      ],
      ownershipVerificationStatus: '4/4 strong distinctive matches verified against private intake log',
      currentLifecycleStatus: 'Awaiting Administrative Physical Verification & Handover',
      aiRecommendation: 'Proceed with administrative physical verification. Visual and hidden distinctive marks exhibit high semantic congruence. Human officer signature required for physical release.',
      disclaimer: 'AI-generated synthesis based on multi-source evidence. Administrative decision and physical inspection are strictly mandatory prior to asset release.'
    };
  }

  /**
   * Detects Potential Duplicate Reports across the campus system
   * @param {Array<Object>} foundReports
   * @returns {Promise<Array<Object>>}
   */
  static async detectDuplicateCases(foundReports) {
    await new Promise(resolve => setTimeout(resolve, 500));

    // Simulated cluster of duplicate reports for water bottle
    return [
      {
        clusterId: 'DUP-CLUST-104',
        similarityScore: 89,
        suggestedPrimaryId: 'LF-102',
        aiReasoning: 'Reports #LF-102, #LF-117, and #LF-121 share 94% text similarity, identical Royal Blue Milton bottle visual attributes, and overlapping intake locations at Library Entrance.',
        cases: [
          {
            id: 'LF-102',
            title: 'Blue bottle found near library',
            reporter: 'Security Desk',
            department: 'Library Lost & Found',
            time: 'Yesterday, 10:15 AM',
            location: 'Library Front Lawn'
          },
          {
            id: 'LF-117',
            title: 'Milton blue bottle found at library entrance',
            reporter: 'Kavita M. (Student)',
            department: 'Library Lost & Found',
            time: 'Yesterday, 11:30 AM',
            location: 'Library Turnstiles'
          },
          {
            id: 'LF-121',
            title: 'Blue drinking bottle discovered near library',
            reporter: 'Housekeeping Staff',
            department: 'Central Lost & Found',
            time: 'Yesterday, 02:00 PM',
            location: 'Library Lobby'
          }
        ],
        comparisonMatrix: {
          textSimilarity: 94,
          imageSimilarity: 88,
          locationSimilarity: 96,
          timeWindowSimilarity: 85,
          attributeSimilarity: 92
        }
      }
    ];
  }

  /**
   * Multilingual Speech-to-Text & NLP extraction
   * @param {string} language - 'en' | 'kn' | 'hi' | 'ta' | 'te'
   * @param {string} rawAudioOrPreset
   * @returns {Promise<Object>}
   */
  static async processVoiceReport(language = 'en', presetText = '') {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const transcriptPresets = {
      en: 'I lost my blue Milton water bottle yesterday afternoon near the central library entrance.',
      kn: 'ನಾನು ನಿನ್ನೆ ಮಧ್ಯಾಹ್ನ ಕೇಂದ್ರ ಗ್ರಂಥಾಲಯದ ಪ್ರವೇಶ ದ್ವಾರದ ಬಳಿ ನನ್ನ ನೀಲಿ ಮಿಲ್ಟನ್ ನೀರಿನ ಬಾಟಲಿಯನ್ನು ಕಳೆದುಕೊಂಡಿದ್ದೇನೆ.',
      hi: 'मैंने कल दोपहर सेंट्रल लाइब्रेरी के प्रवेश द्वार के पास अपनी नीली मिल्टन पानी की बोतल खो दी थी।',
      ta: 'நேற்று மதியம் மத்திய நூலக நுழைவாயில் அருகே எனது நீல நிற மில்டன் தண்ணீர் பாட்டிலை தொலைத்துவிட்டேன்.',
      te: 'నిన్న మధ్యాహ్నం సెంట్రల్ లైబ్రరీ ప్రవేశ ద్వారం వద్ద నా నీలం రంగు మిల్టన్ వాటర్ బాటిల్ పోగొట్టుకున్నాను.'
    };

    const transcript = presetText || transcriptPresets[language] || transcriptPresets.en;

    return {
      language,
      transcript,
      englishTranslation: 'I lost my blue Milton water bottle yesterday afternoon near the central library entrance.',
      extractedStructuredInfo: {
        itemCategory: 'Water Bottle',
        brand: 'Milton',
        primaryColor: 'Blue',
        lostLocation: 'Central Library Entrance',
        estimatedTime: 'Yesterday Afternoon',
        urgency: 'Medium',
        confidenceScore: 0.95
      }
    };
  }
}
