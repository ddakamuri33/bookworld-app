package com.bookworld.api.service;

import com.bookworld.api.dto.*;
import com.bookworld.api.exception.InsufficientStockException;
import com.bookworld.api.exception.ResourceNotFoundException;
import com.bookworld.api.model.Book;
import com.bookworld.api.model.Order;
import com.bookworld.api.model.OrderItem;
import com.bookworld.api.repository.BookRepository;
import com.bookworld.api.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final BookRepository bookRepository;

    @Transactional
    public OrderResponse placeOrder(PlaceOrderRequest request) {
        Order order = new Order();
        double total = 0.0;

        for (CartItemRequest itemReq : request.getItems()) {
            Book book = bookRepository.findById(itemReq.getBookId())
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Book not found with id: " + itemReq.getBookId()));

            if (book.getStock() < itemReq.getQuantity()) {
                throw new InsufficientStockException(
                    "Insufficient stock for \"" + book.getTitle() + "\". Available: " + book.getStock());
            }

            book.setStock(book.getStock() - itemReq.getQuantity());
            bookRepository.save(book);

            OrderItem orderItem = new OrderItem();
            orderItem.setBook(book);
            orderItem.setQuantity(itemReq.getQuantity());
            orderItem.setPriceAtPurchase(book.getPrice());
            order.addItem(orderItem);

            total += book.getPrice() * itemReq.getQuantity();
        }

        order.setTotalAmount(total);
        Order saved = orderRepository.save(order);
        return toResponse(saved);
    }

    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll().stream()
            .map(this::toResponse)
            .collect(Collectors.toList());
    }

    public OrderResponse getOrderById(Long id) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
        return toResponse(order);
    }

    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream()
            .map(i -> new OrderItemResponse(
                i.getBook().getId(),
                i.getBook().getTitle(),
                i.getQuantity(),
                i.getPriceAtPurchase()
            ))
            .collect(Collectors.toList());

        return new OrderResponse(order.getId(), order.getOrderDate(), order.getTotalAmount(), items);
    }
}
