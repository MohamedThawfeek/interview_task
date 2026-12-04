exports.unitsDropdown = async () => {
  const values = [
    { label: "Pieces", value: "PCS" },
    { label: "Kilograms", value: "KG" },
    { label: "Grams", value: "G" },
    { label: "Metric Tons", value: "TON" },
    { label: "Liters", value: "LITER" },
    { label: "Milliliters", value: "ML" },
    { label: "Meters", value: "METER" },
    { label: "Centimeters", value: "CM" },
    { label: "Millimeters", value: "MM" },
    { label: "Square Meters", value: "SQM" },
    { label: "Cubic Meters", value: "CBM" },
    { label: "Sets", value: "SET" },
    { label: "Pairs", value: "PAIR" },
    { label: "Boxes", value: "BOX" },
    { label: "Cartons", value: "CARTON" },
    { label: "Rolls", value: "ROLL" },
    { label: "Bundles", value: "BUNDLE" },
    { label: "Sheets", value: "SHEET" },
    { label: "Dozens", value: "DOZEN" },
    { label: "Bottles", value: "BOTTLE" },
  ];

  return values;
};
