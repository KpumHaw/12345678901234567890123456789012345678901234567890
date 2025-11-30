import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.awt.*;
import java.net.URL;
import java.util.List;
import java.util.*;
import java.util.stream.Collectors;

public class ChristmasShop extends JFrame {

    private JPanel productPanel;
    private String currentFilter = "all";

    // 23 товари (те саме, що було в HTML)
    private final List<Product> products = Arrays.asList(
        new Product("tree", "Штучна ялинка «Королівська» 210 см з шишками та ягодами...", "https://images.unsplash.com/photo-1606836576981-c7c2b52f2e6a?w=600", "NEW", "★★★★☆", "4.5 (1273)", "6 990 ₴", "9 990 ₴", "-30%"),
        new Product("tree", "Ялинка лита «Альпійська» 180 см зелена преміум...", "https://images.unsplash.com/photo-1542282088-0b220d360d5b?w=600", null, "★★★★★", "4.9 (892)", "8 450 ₴", null, null),
        new Product("tree", "Ялинка засніжена «Скандинавська» 150 см...", "https://images.unsplash.com/photo-1578662996442-48f58f2b8bc5?w=600", null, "★★★★☆", "4.6 (567)", "5 290 ₴", "7 200 ₴", null),
        new Product("tree", "Міні ялинка в горщику 90 см з LED...", "https://images.unsplash.com/photo-1572542706454-90c9b1efd4a0?w=600", null, "★★★★★", "4.8 (1890)", "1 990 ₴", null, null),

        new Product("lights", "Гірлянда 500 LED тепле світло 30 м...", "https://images.unsplash.com/photo-1607346701632-7d8443ac6633?w=600", "ХІТ", "★★★★☆", "4.7 (2104)", "1 290 ₴", "1 890 ₴", null),
        new Product("lights", "Гірлянда-штора 3×3 м 600 LED...", "https://images.unsplash.com/photo-1543589077-47d81606ab53?w=600", null, "★★★★★", "5.0 (3120)", "1 490 ₴", null, null),
        new Product("lights", "Гірлянда на батарейках 10 м мідний дріт...", "https://images.unsplash.com/photo-1578496479603-94b9e7ee5ecb?w=600", null, "★★★★☆", "4.6 (876)", "399 ₴", null, null),
        new Product("lights", "Фігура «Олень» світлодіодна 120 см...", "https://images.unsplash.com/photo-1607346701632-7d8443ac6633?w=600", null, "★★★★★", "4.9 (543)", "4 990 ₴", "6 500 ₴", "-23%"),

        new Product("decor", "Набір ялинкових куль 120 шт червоно-золоті...", "https://images.unsplash.com/photo-1572542706454-90c9b1efd4a0?w=600", null, "★★★★★", "4.8 (3421)", "1 799 ₴", null, null),
        new Product("decor", "Верхівка «Зірка» з підсвіткою 25 см...", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600", null, "★★★★☆", "4.7 (987)", "690 ₴", null, null),
        new Product("decor", "Набір фігурок «Санта та сніговики» 12 шт...", "https://images.unsplash.com/photo-1515834028788-12ee9f8104d5?w=600", null, "★★★★★", "4.9 (1201)", "1 250 ₴", null, null),
        new Product("decor", "Банти червоні оксамитові 20 шт...", "https://images.unsplash.com/photo-1607346701632-7d8443ac6633?w=600", null, "★★★★☆", "4.5 (456)", "890 ₴", null, null),

        new Product("other", "Різдвяний вінок на двері 50 см...", "https://images.unsplash.com/photo-1543589077-47d81606ab53?w=600", "АКЦІЯ", "Різдвяний вінок на двері 50 см...", "★★★★★", "4.9 (2109)", "1 490 ₴", "2 200 ₴", "-32%"),
        new Product("other", "Проектор «Снігопад» для дому...", "https://images.unsplash.com/photo-1607346701632-7d8443ac6633?w=600", null, "★★★★☆", "4.6 (1345)", "2 990 ₴", null, null),
        new Product("other", "Подарункові мішечки з вишивкою 50 шт...", "https://images.unsplash.com/photo-1578496479603-94b9e7ee5ecb?w=600", null, "★★★★★", "5.0 (890)", "990 ₴", null, null),
        new Product("other", "Адвент-календар дерев'яний з LED...", "https://images.unsplash.com/photo-1542282088-0b220d360d5b?w=600", null, "★★★★★", "4.9 (2100)", "3 490 ₴", null, null),
        new Product("other", "Свічки ароматичні «Різдвяна казка» 6 шт...", "https://images.unsplash.com/photo-1606836576981-c7c2b52f2e6a?w=600", null, "★★★★☆", "4.7 (678)", "790 ₴", null, null),
        new Product("other", "Декоративні санки дерев'яні 80 см...", "https://images.unsplash.com/photo-1578662996442-48f58f2b8bc5?w=600", null, "★★★★★", "4.8 (432)", "2 850 ₴", null, null),
        new Product("other", "Плед з оленями 200×150 см...", "https://images.unsplash.com/photo-1515834028788-12ee9f8104d5?w=600", null, "★★★★☆", "4.6 (987)", "1 290 ₴", null, null),
        new Product("other", "Аромати для дому «Зима» 4×100 мл...", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600", null, "★★★★★", "4.9 (543)", "1 190 ₴", null, null),
        new Product("tree", "Настільна ялинка 60 см з прикрасами...", "https://images.unsplash.com/photo-1543589077-47d81606ab53?w=600", null, "★★★★☆", "4.5 (1876)", "990 ₴", null, null),
        new Product("lights", "Гірлянда «Метеоритний дощ» 8 трубок...", "https://images.unsplash.com/photo-1572542706454-90c9b1efd4a0?w=600", null, "★★★★★", "4.9 (2987)", "1 890 ₴", null, null),
        new Product("decor", "Скляні іграшки ручної роботи 15 шт...", "https://images.unsplash.com/photo-1607346701632-7d8443ac6633?w=600", null, "★★★★★", "5.0 (765)", "3 990 ₴", null, null)
    );

    public ChristmasShop() {
        setTitle("Різдвяний магазин 2025");
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setSize(1400, 900);
        setLocationRelativeTo(null);
        getContentPane().setBackground(new Color(15, 81, 50));

        // Заголовок
        JLabel title = new JLabel("Різдвяний магазин 2025", SwingConstants.CENTER);
        title.setFont(new Font("Segoe UI", Font.BOLD, 42));
        title.setForeground(Color.WHITE);
        title.setBorder(new EmptyBorder(30, 0, 20, 0));

        JLabel subtitle = new JLabel("Ялинки • Гірлянди • Прикраси • Декор", SwingConstants.CENTER);
        subtitle.setFont(new Font("Segoe UI", Font.PLAIN, 22));
        subtitle.setForeground(new Color(220, 240, 220));
        subtitle.setBorder(new EmptyBorder(0, 0, 40, 0));

        // Фільтри
        JPanel filterPanel = new JPanel();
        filterPanel.setOpaque(false);
        String[] filters = {"Всі товари", "Ялинки", "Гірлянди", "Прикраси", "Інше"};
        String[] cats = {"all", "tree", "lights", "decor", "other"};
        ButtonGroup group = new ButtonGroup();

        for (int i = 0; i < filters.length; i++) {
            JToggleButton btn = new JToggleButton(filters[i]);
            btn.setFont(new Font("Segoe UI", Font.BOLD, 16));
            btn.setForeground(Color.WHITE);
            btn.setBackground(new Color(255,255,255,70));
            btn.setBorderPainted(false);
            btn.setFocusPainted(false);
            btn.setCursor(new Cursor(Cursor.HAND_CURSOR));
            String cat = cats[i];
            btn.addActionListener(e -> {
                currentFilter = cat;
                updateProducts();
            });
            if (i == 0) btn.setSelected(true);
            filterPanel.add(btn);
            group.add(btn);
        }

        // Сітка товарів
        productPanel = new JPanel(new GridLayout(0, 4, 20, 20));
        productPanel.setBorder(new EmptyBorder(20, 40, 40, 40));
        productPanel.setOpaque(false);

        JScrollPane scroll = new JScrollPane(productPanel);
        scroll.setOpaque(false);
        scroll.getViewport().setOpaque(false);
        scroll.setBorder(null);

        add(title, BorderLayout.NORTH);
        add(subtitle, BorderLayout.NORTH); // можна в один панель, але так простіше
        add(filterPanel, BorderLayout.CENTER);
        add(scroll, BorderLayout.SOUTH);

        // Додати всі товари при старті
        updateProducts();

        setVisible(true);
    }

    private void updateProducts() {
        productPanel.removeAll();
        List<Product> list = currentFilter.equals("all")
            ? products
            : products.stream().filter(p -> p.category.equals(currentFilter)).collect(Collectors.toList());

        for (Product p : list) {
            productPanel.add(createCard(p));
        }
        productPanel.revalidate();
        productPanel.repaint();
    }

    private JPanel createCard(Product p) {
        JPanel card = new JPanel(new BorderLayout());
        card.setPreferredSize(new Dimension(300, 420));
        card.setBackground(Color.WHITE);
        card.setBorder(BorderFactory.createEmptyBorder(10,10,20,10));
        card.setCursor(new Cursor(Cursor.HAND_CURSOR));

        // Фото
        JLabel imgLabel = new JLabel();
        imgLabel.setHorizontalAlignment(JLabel.CENTER);
        try {
            ImageIcon icon = new ImageIcon(new URL(p.imageUrl));
            Image img = icon.getImage().getScaledInstance(280, 280, Image.SCALE_SMOOTH);
            imgLabel.setIcon(new ImageIcon(img));
        } catch (Exception e) {
            imgLabel.setText("Зображення");
            imgLabel.setForeground(Color.GRAY);
        }

        if (p.badge != null) {
            JLabel badge = new JLabel(p.badge);
            badge.setForeground(Color.WHITE);
            badge.setBackground(new Color(220, 53, 69));
            badge.setOpaque(true);
            badge.setHorizontalAlignment(JLabel.CENTER);
            badge.setFont(new Font("Segoe UI", Font.BOLD, 13));
            badge.setBorder(new EmptyBorder(5,12,5,12));
            JPanel top = new JPanel(new BorderLayout());
            top.setOpaque(false);
            top.add(badge, BorderLayout.NORTH);
            top.add(imgLabel);
            card.add(top, BorderLayout.CENTER);
        } else {
            card.add(imgLabel, BorderLayout.CENTER);
        }

        // Інформація
        JPanel info = new JPanel();
        info.setLayout(new BoxLayout(info, BoxLayout.Y_AXIS));
        info.setBorder(new EmptyBorder(15,15,15,15));
        info.setBackground(Color.WHITE);

        JLabel title = new JLabel("<html><div style='width:260px'>" + p.title + "</div></html>");
        title.setFont(new Font("Segoe UI", Font.PLAIN, 15));

        JLabel rating = new JLabel(p.stars + "  " + p.rating);
        rating.setFont(new Font("Segoe UI", Font.PLAIN, 14));
        rating.setForeground(new Color(255, 193, 7));

        JPanel pricePanel = new JPanel(new FlowLayout(FlowLayout.LEFT));
        pricePanel.setBackground(Color.WHITE);
        JLabel price = new JLabel(p.price);
        price.setFont(new Font("Segoe UI", Font.BOLD, 24));
        price.setForeground(new Color(214, 51, 132));
        pricePanel.add(price);
        if (p.oldPrice != null) {
            JLabel old = new JLabel(p.oldPrice);
            old.setFont(new Font("Segoe UI", Font.PLAIN, 16));
            old.setForeground(Color.GRAY);
            old.setText("<html><s>" + p.oldPrice + "</s></html>");
            pricePanel.add(old);
        }
        if (p.discount != null) {
            JLabel disc = new JLabel(p.discount);
            disc.setForeground(Color.WHITE);
            disc.setBackground(new Color(214, 51, 132));
            disc.setOpaque(true);
            disc.setBorder(new EmptyBorder(4,10,4,10));
            pricePanel.add(disc);
        }

        info.add(title);
        info.add(Box.createVerticalStrut(8));
        info.add(rating);
        info.add(Box.createVerticalStrut(10));
        info.add(pricePanel);

        card.add(info, BorderLayout.SOUTH);

        // Ховер-ефект
        card.addMouseListener(new java.awt.event.MouseAdapter() {
            public void mouseEntered(java.awt.event.MouseEvent evt) {
                card.setBorder(BorderFactory.createLineBorder(new Color(255, 193, 7), 3));
            }
            public void mouseExited(java.awt.event.MouseEvent evt) {
                card.setBorder(BorderFactory.createEmptyBorder(10,10,20,10));
            }
        });

        return card;
    }

    // Клас товару
    static class Product {
        String category, title, imageUrl, badge, stars, rating, price, oldPrice, discount;
        Product(String c, String t, String i, String b, String s, String r, String p, String op, String d) {
            category = c; title = t; imageUrl = i; badge = b; stars = s; rating = r; price = p; oldPrice = op; discount = d;
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            try {
                UIManager.setLookAndFeel(UIManager.getSystemLookAndFeel());
            } catch (Exception ignored) {}
            new ChristmasShop();
        });
    }
}
