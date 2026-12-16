let pyodide

self.onmessage = async (event) => {
  const { type, requestId, code, functionName, tests } = event.data
  if (type !== 'run') return

  if (!pyodide) {
    self.postMessage({
      type: 'result',
      requestId,
      result: { all_passed: false, passed: 0, total: tests.length, message: 'Python is still loading.' },
    })
    return
  }

  try {
    pyodide.globals.set('submission_code', code)
    pyodide.globals.set('submission_function', functionName)
    pyodide.globals.set('submission_tests', JSON.stringify(tests))

    const resultProxy = await pyodide.runPythonAsync(`
import json
import traceback

_test_cases = json.loads(submission_tests)
_result = {
    "all_passed": False,
    "passed": 0,
    "total": len(_test_cases),
    "message": "",
}
_namespace = {}

try:
    exec(compile(submission_code, "<user_code>", "exec"), _namespace)
    _solution = _namespace.get(submission_function)
    if not callable(_solution):
        raise NameError(f"Define a function named {submission_function}().")

    for _index, _test_case in enumerate(_test_cases, start=1):
        try:
            _actual = _solution(*_test_case["args"])
        except Exception as _error:
            _result["error_type"] = type(_error).__name__
            _result["traceback"] = traceback.format_exc()
            _result["message"] = (
                f"Test {_index} raised {type(_error).__name__}: {_error}"
            )
            break

        if _actual != _test_case["expected"]:
            _result["message"] = (
                f"Test {_index} failed: expected {_test_case['expected']!r}, "
                f"got {_actual!r}."
            )
            break

        _result["passed"] += 1
    else:
        _result["all_passed"] = True
        _result["message"] = f"Passed all {len(_test_cases)} test(s)."
except Exception as _error:
    _result["error_type"] = type(_error).__name__
    _result["traceback"] = traceback.format_exc()
    _result["message"] = f"{type(_error).__name__}: {_error}"

_result
`)

    const result = resultProxy.toJs({ dict_converter: Object.fromEntries })
    resultProxy.destroy()
    self.postMessage({ type: 'result', requestId, result })
  } catch (error) {
    self.postMessage({
      type: 'result',
      requestId,
      result: {
        all_passed: false,
        passed: 0,
        total: tests.length,
        message: `Python runtime error: ${error.message}`,
      },
    })
  } finally {
    pyodide.globals.delete('submission_code')
    pyodide.globals.delete('submission_function')
    pyodide.globals.delete('submission_tests')
  }
}

importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js')

loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/' })
  .then((runtime) => {
    pyodide = runtime
    self.postMessage({ type: 'ready' })
  })
  .catch((error) => {
    self.postMessage({ type: 'init_error', message: error.message })
  })
