// Clean Groovy demo
class GroovyDemo {
    static int add(int a, int b) { a + b }

    static void main(String[] args) {
        def name = "Rohan"
        println "Hello, ${name}!"
        println "5 + 7 = ${add(5, 7)}"
    }
}
