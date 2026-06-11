package Mytry;

public class LinkedLIst {
    Node head;

    public Node getHead() {
        return head;
    }

    public void setHead(Node head) {
        this.head = head;
    }

    public void addAtStart(int add){
        Node node = new Node(3);
        node.setNext(this.head);
        this.head = node;

    }
}
