const explanations = {
  SyntaxError: {
    english: {
      explanation: "Python couldn't read this line because its syntax is incomplete or out of order.",
      hint: 'Check the nearby brackets, quotes, and punctuation.',
    },
    tamil: {
      explanation: 'இந்த வரியின் Python syntax முழுமையாக இல்லை அல்லது வரிசை தவறாக உள்ளது.',
      hint: 'அருகிலுள்ள அடைப்புக்குறிகள், மேற்கோள்கள், நிறுத்தற்குறிகளைச் சரிபார்க்கவும்.',
    },
  },
  IndentationError: {
    english: {
      explanation: "This line's indentation doesn't match the block around it.",
      hint: 'Compare its spaces with the other lines inside the same block.',
    },
    tamil: {
      explanation: 'இந்த வரியின் உள்தள்ளல் அருகிலுள்ள code block-உடன் பொருந்தவில்லை.',
      hint: 'அதே block-இல் உள்ள மற்ற வரிகளின் இடைவெளியுடன் ஒப்பிடவும்.',
    },
  },
  TabError: {
    english: {
      explanation: 'This block mixes tabs and spaces for indentation.',
      hint: 'Use the same kind of indentation throughout the block.',
    },
    tamil: {
      explanation: 'இந்த block-இல் tabs மற்றும் spaces இரண்டும் உள்தள்ளலுக்குப் பயன்படுத்தப்பட்டுள்ளன.',
      hint: 'முழு block-இலும் ஒரே வகையான உள்தள்ளலைப் பயன்படுத்தவும்.',
    },
  },
  NameError: {
    english: {
      explanation: "Python can't find a name used on this line.",
      hint: 'Check its spelling and whether it was defined before use.',
    },
    tamil: {
      explanation: 'இந்த வரியில் பயன்படுத்திய பெயரை Python கண்டுபிடிக்க முடியவில்லை.',
      hint: 'பெயரின் எழுத்துப்பிழையையும், பயன்படுத்துவதற்கு முன் அது வரையறுக்கப்பட்டுள்ளதா என்பதையும் சரிபார்க்கவும்.',
    },
  },
  UnboundLocalError: {
    english: {
      explanation: 'This local variable is being used before it gets a value.',
      hint: 'Check every path through the function to see where the variable is assigned.',
    },
    tamil: {
      explanation: 'இந்த local variable-க்கு மதிப்பு கொடுக்கும் முன் அது பயன்படுத்தப்படுகிறது.',
      hint: 'Function-இன் எல்லா வழிகளிலும் அந்த variable எங்கு மதிப்பைப் பெறுகிறது எனச் சரிபார்க்கவும்.',
    },
  },
  TypeError: {
    english: {
      explanation: 'This operation received a value of a type it cannot use.',
      hint: 'Check the types of the values being combined or passed to this operation.',
    },
    tamil: {
      explanation: 'இந்த செயலுக்கு பயன்படுத்த முடியாத வகை மதிப்பு கிடைத்துள்ளது.',
      hint: 'சேர்க்கப்படும் அல்லது இந்த செயலுக்கு அனுப்பப்படும் மதிப்புகளின் வகைகளைச் சரிபார்க்கவும்.',
    },
  },
  IndexError: {
    english: {
      explanation: 'This line asks for a list position that is not available.',
      hint: 'Check the list length and make sure the index is within its bounds.',
    },
    tamil: {
      explanation: 'இந்த வரி பட்டியலில் இல்லாத இடத்தைக் கேட்கிறது.',
      hint: 'பட்டியலின் நீளத்தையும், index அதன் வரம்புக்குள் உள்ளதா என்பதையும் சரிபார்க்கவும்.',
    },
  },
  ZeroDivisionError: {
    english: {
      explanation: 'This line tries to divide a number by zero.',
      hint: 'Check that the divisor has a non-zero value before dividing.',
    },
    tamil: {
      explanation: 'இந்த வரி ஒரு எண்ணை பூஜ்ஜியத்தால் வகுக்க முயல்கிறது.',
      hint: 'வகுக்கும் மதிப்பு பூஜ்ஜியம் அல்ல என்பதைச் சரிபார்க்கவும்.',
    },
  },
  KeyError: {
    english: {
      explanation: 'This line asks a dictionary for a key that is not present.',
      hint: 'Check which keys the dictionary contains before looking one up.',
    },
    tamil: {
      explanation: 'இந்த வரி அகராதியில் இல்லாத key-ஐக் கேட்கிறது.',
      hint: 'ஒரு key-ஐத் தேடுவதற்கு முன் அகராதியில் உள்ள keys-ஐச் சரிபார்க்கவும்.',
    },
  },
  ValueError: {
    english: {
      explanation: 'This operation received a value in a format it cannot use.',
      hint: 'Check the value before converting it or passing it to this operation.',
    },
    tamil: {
      explanation: 'இந்த செயலுக்கு பயன்படுத்த முடியாத வடிவிலான மதிப்பு கிடைத்துள்ளது.',
      hint: 'மதிப்பை மாற்றுவதற்கு அல்லது செயலுக்கு அனுப்புவதற்கு முன் சரிபார்க்கவும்.',
    },
  },
  AttributeError: {
    english: {
      explanation: 'This value does not have the property or method used on this line.',
      hint: 'Check the value type and the spelling of the property or method.',
    },
    tamil: {
      explanation: 'இந்த வரியில் பயன்படுத்திய property அல்லது method இந்த மதிப்பில் இல்லை.',
      hint: 'மதிப்பின் வகையையும் property அல்லது method-இன் எழுத்துப்பிழையையும் சரிபார்க்கவும்.',
    },
  },
  ModuleNotFoundError: {
    english: {
      explanation: 'Python could not find the module named in the import.',
      hint: 'Check the module name and whether it is available in this Python environment.',
    },
    tamil: {
      explanation: 'Import-இல் குறிப்பிடப்பட்ட module-ஐ Python கண்டுபிடிக்க முடியவில்லை.',
      hint: 'Module பெயரையும் இந்த Python சூழலில் அது உள்ளதா என்பதையும் சரிபார்க்கவும்.',
    },
  },
  ImportError: {
    english: {
      explanation: 'Python could not import the requested name from that module.',
      hint: 'Check the module and imported name for spelling or availability.',
    },
    tamil: {
      explanation: 'அந்த module-இலிருந்து கேட்ட பெயரை Python import செய்ய முடியவில்லை.',
      hint: 'Module மற்றும் import செய்யும் பெயரின் எழுத்துப்பிழை அல்லது கிடைப்பைச் சரிபார்க்கவும்.',
    },
  },
  RecursionError: {
    english: {
      explanation: 'This function keeps calling itself too many times.',
      hint: 'Check that each recursive path moves toward a stopping condition.',
    },
    tamil: {
      explanation: 'இந்த function தன்னைத்தானே பலமுறை அழைக்கிறது.',
      hint: 'ஒவ்வொரு recursive அழைப்பும் நிறுத்த நிபந்தனையை நோக்கி நகர்கிறதா எனச் சரிபார்க்கவும்.',
    },
  },
}

const speechVariations = {
  english: {
    name: [
      "Oh no! You typed '{wrong}'. '{nearest}' lost a letter—please return it!",
      "Oops! '{wrong}' showed up, but '{nearest}' is in your code. Help them meet!",
      "Tiny name mix-up! '{wrong}' is looking for '{nearest}'. Point it the right way!",
      "Uh-oh! '{wrong}' took a wrong turn; '{nearest}' is the name your code knows!",
    ],
    unbound: [
      'Oops! This variable arrived before its value. Give it a value before its big moment!',
      'This variable is waiting for its first value. Introduce them before they start working!',
      'Uh-oh! A variable tried to work before getting its value. Check where it is assigned!',
      'That variable is ready to help, but it has no value yet. Check its first assignment!',
    ],
    syntax: [
      'Oh no! Line {line} tripped over punctuation. A colon or bracket may be missing!',
      'Yikes! Line {line} has a tiny syntax knot. Check its punctuation!',
      'Line {line} made Python blink twice. Check for a missing colon or bracket!',
      'Oops! Line {line} misplaced a punctuation mark. Help it find its spot!',
    ],
    indentation: [
      'Oops! Line {line} is standing in the wrong column. Nudge its indentation!',
      'Line {line} wandered out of its code block. Guide it back!',
      'Uh-oh! The spaces on line {line} started a little parade. Straighten their line!',
      'Line {line} is playing hide-and-seek with its indentation. Check its position!',
    ],
    type: [
      'Oops! Line {line} introduced two values that do not get along. Check their types!',
      'A tiny type mix-up on line {line}! Help those values understand each other!',
      'Line {line} put mismatched values on a team. Check what each one can do!',
      'Uh-oh! The values on line {line} brought different rulebooks. Check their types!',
    ],
    index: [
      'Oh no! Line {line} reached past the end of the list. Count its positions!',
      'Line {line} looked for a list item that is not there. Check the bounds!',
      'Oops! That list is shorter than line {line} expected. Count before reaching!',
      'The list item on line {line} skipped town. Check the index!',
    ],
    zeroDivision: [
      'Whoa! Line {line} tried to divide by zero. Zero is not sharing today!',
      'Line {line} asked zero to be a divisor. Zero politely said no!',
      'Math alarm! The divisor on line {line} is zero. Give it a quick check!',
      'Oops! Line {line} found the one number math will not divide by. Check the divisor!',
    ],
    key: [
      'Oops! Line {line} asked the dictionary for a key that is not home!',
      'That dictionary key on line {line} is playing hide-and-seek. Check the available keys!',
      'Line {line} knocked on a missing dictionary key. Check its spelling!',
      'The key on line {line} missed the dictionary meetup. Check which keys are inside!',
    ],
    value: [
      'Oops! Line {line} got a value dressed for the wrong operation. Check its format!',
      'A value on line {line} brought the wrong outfit. Check what the operation expects!',
      'Line {line} found a value that does not fit. Give its format a quick look!',
      'Uh-oh! The value on line {line} is not ready for that operation. Check it first!',
    ],
    attribute: [
      'Oops! Line {line} asked this value for a feature it does not have!',
      'That value on line {line} has no such button. Check its type and method!',
      'Line {line} called a method that is not on this value’s guest list!',
      'A property went missing on line {line}. Check the value and its available features!',
    ],
    import: [
      'Oops! Python cannot find that import. Check the name on line {line}!',
      'The module for line {line} did not make it to the party. Check its name!',
      'Line {line} is waiting for an import that is not available. Check the module!',
      'That import took a detour. Check the module and name on line {line}!',
    ],
    recursion: [
      'Line {line} keeps calling itself. It may need a clearer stopping point!',
      'Oops! This function is stuck in a call-me-back loop. Check its stopping condition!',
      'The function on line {line} is going in circles. Help it find the exit!',
      'Recursion is having a very long conversation. Check how it can stop!',
    ],
    other: [
      'Oops! Python found a little snag on line {line}. Check the values nearby!',
      'Line {line} surprised Python. Take a peek at the values it is using!',
      'A tiny code gremlin popped up on line {line}. Check the operation and its inputs!',
      'Python hit a speed bump on line {line}. Check what that line is trying to do!',
    ],
  },
}

const speechGroupByErrorType = {
  SyntaxError: 'syntax',
  IndentationError: 'indentation',
  TabError: 'indentation',
  NameError: 'name',
  UnboundLocalError: 'unbound',
  TypeError: 'type',
  IndexError: 'index',
  ZeroDivisionError: 'zeroDivision',
  KeyError: 'key',
  ValueError: 'value',
  AttributeError: 'attribute',
  ModuleNotFoundError: 'import',
  ImportError: 'import',
  RecursionError: 'recursion',
}

function findErrorLine(traceback) {
  const userCodeFrames = Array.from(
    traceback.matchAll(/File ["']<user_code>["'], line (\d+)/g),
    (match) => Number(match[1]),
  )
  if (userCodeFrames.length > 0) return userCodeFrames[userCodeFrames.length - 1]

  return 1
}

function findUndefinedName(errorMessage) {
  return errorMessage.match(/name ['"]([^'"]+)['"] is not defined/i)?.[1]
    ?? errorMessage.match(/function named ['"]?([A-Za-z_]\w*)/i)?.[1]
}

function findDefinedNames(code) {
  const names = new Set()
  const patterns = [
    /^\s*(?:async\s+)?def\s+([A-Za-z_]\w*)/gm,
    /^\s*class\s+([A-Za-z_]\w*)/gm,
    /^\s*([A-Za-z_]\w*)\s*(?::=|=(?!=))/gm,
    /\bfor\s+([A-Za-z_]\w*)\s+in\b/g,
  ]

  for (const pattern of patterns) {
    for (const match of code.matchAll(pattern)) names.add(match[1])
  }
  for (const match of code.matchAll(/^\s*(?:async\s+)?def\s+[A-Za-z_]\w*\s*\(([^)]*)\)/gm)) {
    for (const parameter of match[1].matchAll(/\b([A-Za-z_]\w*)\b/g)) {
      names.add(parameter[1])
    }
  }
  return Array.from(names)
}

function editDistance(left, right) {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index)
  let current = []

  for (let row = 1; row <= left.length; row += 1) {
    current = [row]
    for (let column = 1; column <= right.length; column += 1) {
      current[column] = Math.min(
        current[column - 1] + 1,
        previous[column] + 1,
        previous[column - 1] + (left[row - 1] === right[column - 1] ? 0 : 1),
      )
    }
    previous.splice(0, previous.length, ...current)
  }

  return previous[right.length]
}

function findClosestName(undefinedName, code) {
  if (!undefinedName) return null
  const closest = findDefinedNames(code)
    .map((name) => ({ name, distance: editDistance(undefinedName, name) }))
    .sort((left, right) => left.distance - right.distance)
  const threshold = Math.max(1, Math.floor(undefinedName.length * 0.4))

  if (!closest[0] || closest[0].distance > threshold) return null
  if (closest[1]?.distance === closest[0].distance) return null
  return closest[0].name
}

function identifySyntaxIssue(errorMessage, codeLine) {
  const message = errorMessage.toLowerCase()
  if (message.includes('expected') && message.includes(':')) return 'colon'
  if (message.includes('unterminated string') || message.includes('eol while scanning string')) return 'quote'
  if (message.includes('never closed') || message.includes('was not closed') || message.includes('unmatched')) return 'bracket'
  if (message.includes('expected an indented block')) return 'indent'

  const openerCount = (codeLine.match(/[([{]/g) ?? []).length
  const closerCount = (codeLine.match(/[)\]}]/g) ?? []).length
  if (openerCount > closerCount) return 'bracket'
  if (/\b(if|elif|else|for|while|def|class|try|except|finally|with)\b/.test(codeLine)
    && !codeLine.trimEnd().endsWith(':')) return 'colon'
  return 'syntax'
}

function friendlyValueType(typeName) {
  const friendlyTypes = {
    bool: 'boolean',
    dict: 'dictionary',
    float: 'number',
    int: 'number',
    list: 'list',
    str: 'text',
    tuple: 'tuple',
  }
  return friendlyTypes[typeName] ?? 'value'
}

function chooseSpeech(english, group, values) {
  const replaceValues = (template) => template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '')
  const options = speechVariations.english[group] ?? speechVariations.english.other
  return replaceValues(options[Math.floor(Math.random() * options.length)] ?? english.explanation)
}

function buildRuleBasedHint({ errorType, traceback, code = '', errorMessage = '' }) {
  const errorLine = findErrorLine(traceback ?? '')
  const localized = { ...(explanations[errorType] ?? {
    english: {
      explanation: `Python ran into a ${errorType || 'runtime'} error in your code.`,
      hint: 'Review this line and the values it uses to find what may be unexpected.',
    },
    tamil: {
      explanation: `உங்கள் code-இல் ${errorType || 'runtime'} பிழையை Python கண்டறிந்தது.`,
      hint: 'இந்த வரியையும் அது பயன்படுத்தும் மதிப்புகளையும் சரிபார்க்கவும்.',
    },
  }) }
  const sourceLine = code.split(/\r?\n/)[errorLine - 1] ?? ''
  const speechValues = { line: String(errorLine) }
  let speechGroup = speechGroupByErrorType[errorType] ?? 'other'

  if (errorType === 'NameError') {
    const undefinedName = findUndefinedName(errorMessage)
    const closestName = findClosestName(undefinedName, code)
    speechValues.wrong = (undefinedName ?? 'that name').slice(0, 24)
    speechValues.nearest = (closestName ?? 'a similar name').slice(0, 24)
    if (undefinedName) {
      localized.english = closestName
        ? {
            explanation: `You typed '${undefinedName}' but defined '${closestName}'.`,
            hint: 'Check that you use the same name when you read and update it.',
          }
        : {
            explanation: `Python cannot find '${undefinedName}' in your code.`,
            hint: 'Check its spelling and whether you defined it before using it.',
          }
      localized.tamil = closestName
        ? {
            explanation: `நீங்க '${undefinedName}'னு எழுதியிருக்கீங்க; ஆனா '${closestName}'ன்னு வரையறுத்திருக்கீங்க.`,
            hint: 'அதே பெயரைப் பயன்படுத்துகிறீர்களா என்று சரிபாருங்க.',
          }
        : {
            explanation: `உங்கள் code-ல் '${undefinedName}' என்ற பெயரை Python கண்டுபிடிக்கவில்லை.`,
            hint: 'எழுத்துப்பிழையையும், பயன்படுத்துவதற்கு முன் பெயரை வரையறுத்துள்ளீர்களா என்பதையும் பாருங்க.',
          }
    }
  } else if (errorType === 'SyntaxError') {
    const syntaxIssue = identifySyntaxIssue(errorMessage, sourceLine)
    const issues = {
      colon: {
        english: 'a colon appears to be missing',
        tamil: 'colon விடுபட்டிருக்கலாம்',
      },
      quote: {
        english: 'a string quote may not be closed',
        tamil: 'string-ன் மேற்கோள் குறி மூடப்படாமல் இருக்கலாம்',
      },
      bracket: {
        english: 'a closing bracket may be missing',
        tamil: 'மூடும் bracket விடுபட்டிருக்கலாம்',
      },
      indent: {
        english: 'a code block needs indentation',
        tamil: 'code block-க்கு உள்தள்ளல் தேவைப்படலாம்',
      },
      syntax: {
        english: 'some punctuation may be missing or out of place',
        tamil: 'ஒரு நிறுத்தற்குறி விடுபட்டிருக்கலாம் அல்லது இடம் மாறியிருக்கலாம்',
      },
    }
    localized.english = {
      explanation: `SyntaxError on line ${errorLine}: ${issues[syntaxIssue].english}.`,
      hint: 'Check the punctuation and structure around this line.',
    }
    localized.tamil = {
      explanation: `வரி ${errorLine}-ல் SyntaxError: ${issues[syntaxIssue].tamil}.`,
      hint: 'இந்த வரியின் அருகிலுள்ள நிறுத்தற்குறிகளையும் அமைப்பையும் பாருங்க.',
    }
    speechGroup = syntaxIssue === 'indent' ? 'indentation' : 'syntax'
  } else if (errorType === 'IndentationError' || errorType === 'TabError') {
    const message = errorMessage.toLowerCase()
    const explanation = message.includes('expected an indented block')
      ? 'this code block needs indentation'
      : 'the indentation does not line up with its block'
    const tamilExplanation = message.includes('expected an indented block')
      ? 'இந்த code block-க்கு உள்தள்ளல் தேவை'
      : 'உள்தள்ளல் code block-உடன் பொருந்தவில்லை'
    localized.english = {
      explanation: `IndentationError on line ${errorLine}: ${explanation}.`,
      hint: 'Compare its spaces with the nearby lines in the same block.',
    }
    localized.tamil = {
      explanation: `வரி ${errorLine}-ல் IndentationError: ${tamilExplanation}.`,
      hint: 'அதே block-இல் உள்ள அருகிலுள்ள வரிகளின் இடைவெளியுடன் ஒப்பிடுங்க.',
    }
    speechGroup = 'indentation'
  } else if (errorType === 'TypeError') {
    const operandTypes = errorMessage.match(
      /unsupported operand type\(s\) for (.+?): ['"]([^'"]+)['"] and ['"]([^'"]+)['"]/i,
    )
    if (operandTypes) {
      const operatorNames = { '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide' }
      const operation = operatorNames[operandTypes[1]] ?? 'combine'
      const firstType = friendlyValueType(operandTypes[2])
      const secondType = friendlyValueType(operandTypes[3])
      localized.english = {
        explanation: `On line ${errorLine}, you tried to ${operation} ${firstType} and ${secondType} values.`,
        hint: 'Check the values on this line and whether they can be used together.',
      }
      localized.tamil = {
        explanation: `வரி ${errorLine}-ல் ${firstType}, ${secondType} மதிப்புகளைச் சேர்த்துச் செயல்படுத்த முயற்சித்தீர்கள்.`,
        hint: 'இந்த வரியின் மதிப்புகள் ஒன்றாகப் பயன்படுத்த முடியுமா எனச் சரிபாருங்க.',
      }
    }
  } else if (errorType === 'KeyError') {
    const missingKey = errorMessage.match(/KeyError:\s*['"]([^'"]+)['"]/i)?.[1]
    if (missingKey) {
      localized.english = {
        explanation: `On line ${errorLine}, you looked up the missing dictionary key '${missingKey}'.`,
        hint: 'Check the dictionary keys before requesting this one.',
      }
      localized.tamil = {
        explanation: `வரி ${errorLine}-ல் அகராதியில் இல்லாத '${missingKey}' key-ஐத் தேடினீர்கள்.`,
        hint: 'இந்த key-ஐக் கேட்பதற்கு முன் அகராதியில் உள்ள keys-ஐப் பாருங்க.',
      }
    }
  } else if (errorType === 'ValueError') {
    const invalidNumber = errorMessage.match(/invalid literal for (?:int|float)\(\).*?: ['"]([^'"]+)['"]/i)?.[1]
    if (invalidNumber) {
      localized.english = {
        explanation: `On line ${errorLine}, you tried to convert '${invalidNumber}' into a number, but its text is not numeric.`,
        hint: 'Check the input before converting it.',
      }
      localized.tamil = {
        explanation: `வரி ${errorLine}-ல் '${invalidNumber}'-ஐ எண்ணாக மாற்ற முயற்சித்தீர்கள்; அதில் எண் அல்லாத எழுத்துகள் உள்ளன.`,
        hint: 'மாற்றுவதற்கு முன் உள்ளீட்டைச் சரிபாருங்க.',
      }
    }
  }

  const spoken = chooseSpeech(
    localized.english,
    speechGroup,
    speechValues,
  )

  return {
    errorType,
    line: errorLine,
    english: localized.english,
    tamil: localized.tamil,
    spoken,
  }
}

export async function explainPythonError(errorDetails) {
  return buildRuleBasedHint(errorDetails)
}
