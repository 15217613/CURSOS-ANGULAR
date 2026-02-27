type methodDecoratorStructure = (
    method: Function, 
    context: ClassMemberDecoratorContext
) => PropertyDescriptor | void;

function logMethod(method: Function, context: ClassMemberDecoratorContext) {
    return function (...args: any[]) {
        console.log(`Method: ${String(context.name)} called with arguments: ${args}`);
        const result = method.apply(this, args);
        console.log(`Method ${String(context.name)} returned: ${result}`);
        return result;
    }
}

class Calculadora {
    @logMethod
    sum(a: number, b: number) {
        return a + b;
    }
}

const calc = new Calculadora();
calc.sum(1, 2); // Method sum called with arguments: 1,2
// Method sum returned: 3