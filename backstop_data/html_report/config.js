report({
  "testSuite": "BackstopJS",
  "tests": [
    {
      "pair": {
        "reference": "../bitmaps_reference/backstop_default_Inicio_0_document_0_default.png",
        "test": "../bitmaps_test/20251111-122010/backstop_default_Inicio_0_document_0_default.png",
        "selector": "document",
        "fileName": "backstop_default_Inicio_0_document_0_default.png",
        "label": "Inicio",
        "requireSameDimensions": true,
        "misMatchThreshold": 8,
        "url": "https://monitor177.github.io/color-palette/",
        "referenceUrl": "https://monitor177.github.io/color-palette/",
        "expect": 0,
        "viewportLabel": "default",
        "diff": {
          "isSameDimensions": true,
          "dimensionDifference": {
            "width": 0,
            "height": 0
          },
          "rawMisMatchPercentage": 6.042291666666666,
          "misMatchPercentage": "6.04",
          "analysisTime": 39
        }
      },
      "status": "pass"
    },
    {
      "pair": {
        "reference": "../bitmaps_reference/backstop_default_Paleta_de_colores_0_document_0_default.png",
        "test": "../bitmaps_test/20251111-122010/backstop_default_Paleta_de_colores_0_document_0_default.png",
        "selector": "document",
        "fileName": "backstop_default_Paleta_de_colores_0_document_0_default.png",
        "label": "Paleta de colores",
        "requireSameDimensions": true,
        "misMatchThreshold": 0.1,
        "url": "https://monitor177.github.io/color-palette/",
        "referenceUrl": "https://monitor177.github.io/color-palette/",
        "expect": 0,
        "viewportLabel": "default",
        "diff": {
          "isSameDimensions": true,
          "dimensionDifference": {
            "width": 0,
            "height": 0
          },
          "rawMisMatchPercentage": 6.2439583333333335,
          "misMatchPercentage": "6.24",
          "analysisTime": 39
        },
        "diffImage": "../bitmaps_test/20251111-122010/failed_diff_backstop_default_Paleta_de_colores_0_document_0_default.png"
      },
      "status": "fail"
    }
  ],
  "id": "backstop_default"
});